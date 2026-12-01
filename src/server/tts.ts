import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export type TtsGeneratorFn = (
  text: string,
  voiceName: string,
  outPath: string
) => Promise<void>;

export class TtsValidationError extends Error {}

const VOICE_MAP: Record<'female' | 'male', string> = {
  female: 'pl-PL-ZofiaNeural',
  male: 'pl-PL-MarekNeural',
};

const inFlightSyntheses = new Map<string, Promise<string>>();

export function sanitizeTtsText(rawText: string): string {
  const cleaned = rawText
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) {
    throw new TtsValidationError('Параметр text не должен быть пустым.');
  }
  if (cleaned.length > 300) {
    throw new TtsValidationError('Текст для озвучки слишком длинный (макс. 300 символов).');
  }
  return cleaned;
}

export function resolveEdgeTtsBin(): string {
  if (process.env.EDGE_TTS_BIN) return process.env.EDGE_TTS_BIN;
  const localVenvBin = path.resolve(process.cwd(), '.venv', 'bin', 'edge-tts');
  if (fs.existsSync(localVenvBin)) return localVenvBin;
  return 'edge-tts';
}

export async function defaultEdgeTtsGenerator(
  text: string,
  voiceName: string,
  outPath: string
): Promise<void> {
  const bin = resolveEdgeTtsBin();
  await execFileAsync(
    bin,
    ['--voice', voiceName, '--rate=-5%', '--text', text, '--write-media', outPath],
    { timeout: 20_000 }
  );
}

export async function synthesizeOrReadCachedMp3(params: {
  dataDir: string;
  text: string;
  voice?: 'female' | 'male';
  generator?: TtsGeneratorFn;
}): Promise<{ filePath: string; cacheHit: boolean }> {
  const cleanText = sanitizeTtsText(params.text);
  const voiceKey = params.voice === 'male' ? 'male' : 'female';
  const voiceName = VOICE_MAP[voiceKey];

  const cacheDir = path.join(params.dataDir, 'tts-cache');
  await fs.promises.mkdir(cacheDir, { recursive: true });

  const digest = crypto
    .createHash('sha256')
    .update(`${voiceName}:${cleanText}`)
    .digest('hex')
    .slice(0, 32);

  const cacheFile = path.join(cacheDir, `${digest}.mp3`);

  try {
    const stat = await fs.promises.stat(cacheFile);
    if (stat.isFile() && stat.size > 0) {
      return { filePath: cacheFile, cacheHit: true };
    }
  } catch {
    // Cache miss
  }

  const existingTask = inFlightSyntheses.get(cacheFile);
  if (existingTask) {
    const filePath = await existingTask;
    return { filePath, cacheHit: true };
  }

  const generator = params.generator ?? defaultEdgeTtsGenerator;
  const synthesisPromise = (async () => {
    const tmpFile = `${cacheFile}.${process.pid}.${Date.now()}.tmp`;
    try {
      await generator(cleanText, voiceName, tmpFile);
      const stat = await fs.promises.stat(tmpFile);
      if (!stat.isFile() || stat.size === 0) {
        throw new Error('TTS generator produced an empty file');
      }
      await fs.promises.rename(tmpFile, cacheFile);
      return cacheFile;
    } catch (err) {
      await fs.promises.unlink(tmpFile).catch(() => {});
      throw err;
    } finally {
      inFlightSyntheses.delete(cacheFile);
    }
  })();

  inFlightSyntheses.set(cacheFile, synthesisPromise);
  const filePath = await synthesisPromise;
  return { filePath, cacheHit: false };
}
