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
export class TtsRateLimitError extends Error {}

const VOICE_MAP: Record<'female' | 'male', string> = {
  female: 'pl-PL-ZofiaNeural',
  male: 'pl-PL-MarekNeural',
};

const inFlightSyntheses = new Map<string, Promise<string>>();

function parsePositiveEnvInt(raw: string | undefined, fallback: number): number {
  const num = Number(raw);
  return Number.isFinite(num) && num > 0 ? Math.floor(num) : fallback;
}

async function pruneTtsCache(
  cacheDir: string,
  maxFiles: number,
  maxBytes: number
): Promise<void> {
  try {
    const entries = await fs.promises.readdir(cacheDir);
    const mp3Names = entries.filter((name) => name.endsWith('.mp3'));
    const stats = await Promise.all(
      mp3Names.map(async (name) => {
        const filePath = path.join(cacheDir, name);
        try {
          const st = await fs.promises.stat(filePath);
          if (!st.isFile()) return null;
          return { filePath, size: st.size, mtimeMs: st.mtimeMs };
        } catch {
          return null;
        }
      })
    );

    const files = stats.filter(
      (x): x is { filePath: string; size: number; mtimeMs: number } => x !== null
    );
    let totalBytes = files.reduce((sum, f) => sum + f.size, 0);
    let remainingCount = files.length;
    if (remainingCount <= maxFiles && totalBytes <= maxBytes) {
      return;
    }

    files.sort((a, b) => a.mtimeMs - b.mtimeMs);
    for (const file of files) {
      if (remainingCount <= maxFiles && totalBytes <= maxBytes) {
        break;
      }
      await fs.promises.unlink(file.filePath).catch(() => {});
      remainingCount -= 1;
      totalBytes -= file.size;
    }
  } catch {
    // Ignore cache pruning errors
  }
}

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
  onCacheMiss?: () => void;
  maxCacheFiles?: number;
  maxCacheBytes?: number;
}): Promise<{ filePath: string; cacheHit: boolean }> {
  const cleanText = sanitizeTtsText(params.text);
  const voiceKey = params.voice === 'male' ? 'male' : 'female';
  const voiceName = VOICE_MAP[voiceKey];

  const maxCacheFiles =
    params.maxCacheFiles ??
    parsePositiveEnvInt(process.env.TTS_CACHE_MAX_FILES, 500);
  const maxCacheBytes =
    params.maxCacheBytes ??
    parsePositiveEnvInt(process.env.TTS_CACHE_MAX_MB, 50) * 1024 * 1024;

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
      const now = new Date();
      void fs.promises.utimes(cacheFile, now, now).catch(() => {});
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

  params.onCacheMiss?.();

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
      await pruneTtsCache(cacheDir, maxCacheFiles, maxCacheBytes);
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
