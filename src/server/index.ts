import path from 'node:path';
import { createPolskiHttpServer } from './app';
import { runPushScheduleTick } from './push';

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
});

async function shutdown(signal: string) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  clearInterval(pushTimer);
  await handle.close();
  process.exit(0);
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
