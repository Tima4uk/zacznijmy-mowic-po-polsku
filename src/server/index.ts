import fs from 'node:fs';
import path from 'node:path';
import { createPolskiHttpServer } from './app';
import { describeActiveAiProviders } from './gemini';
import { runPushScheduleTick } from './push';

function loadDotEnvFile(): void {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const raw = fs.readFileSync(envPath, 'utf-8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  } catch (err) {
    console.warn('Warning: failed to read .env file:', err);
  }
}

loadDotEnvFile();

const port = Number(process.env.PORT || '3000');
const host = process.env.HOST || '0.0.0.0';
const dataDir = path.resolve(process.env.DATA_DIR || './data');
const staticDir = path.resolve(process.env.STATIC_DIR || './out');

const handle = createPolskiHttpServer({
  dataDir,
  staticDir,
});

const pushTimer = setInterval(() => {
  void runPushScheduleTick({ repo: handle.repo }).catch((err) => {
    console.warn('Scheduled Web Push tick failed:', err);
  });
}, 60_000);

handle.server.listen(port, host, () => {
  console.log(
    `🦉 Zaczynam mówić po polsku VPS server listening on http://${host}:${port}`
  );
  console.log(`   SQLite + TTS cache dir: ${dataDir}`);
  console.log(`   Static frontend dir:    ${staticDir}`);
  console.log(`   AI (STT + B1 Evaluate): ${describeActiveAiProviders()}`);
});

async function shutdown(signal: string) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  clearInterval(pushTimer);
  await handle.close();
  process.exit(0);
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
