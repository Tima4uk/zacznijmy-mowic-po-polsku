// Service Worker for "Zacznijmy mówić po polsku" PWA
const PAGES_CACHE = 'po-polsku-pages-v7';
const STATIC_CACHE = 'po-polsku-static-v7';
const AUDIO_CACHE = 'po-polsku-audio-v4';
const TTS_CACHE = 'po-polsku-tts-v1';
const META_CACHE = 'po-polsku-meta-v1';
const CURRENT_CACHES = [PAGES_CACHE, STATIC_CACHE, AUDIO_CACHE, TTS_CACHE, META_CACHE];

// Хешированные чанки /_next/static/ накапливаются с каждым деплоем — храним только последние N
const MAX_STATIC_ENTRIES = 150;
const MAX_TTS_ENTRIES = 150;

const PRECACHE_URLS = [
  './',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png',
  'favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PAGES_CACHE).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch((err) => {
        console.warn('Pre-caching some assets failed:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => !CURRENT_CACHES.includes(name))
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys(); // в порядке добавления — удаляем самые старые
  for (let i = 0; i < keys.length - maxEntries; i++) {
    await cache.delete(keys[i]);
  }
}

// Страницы: сеть, при успехе — обновляем кэш (чтобы офлайн была свежая HTML-оболочка)
async function networkFirstPage(request) {
  const cache = await caches.open(PAGES_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return (
      (await cache.match(request)) ||
      (await cache.match('./')) ||
      Response.error()
    );
  }
}

// Аудио: <audio> запрашивает файл кусками (Range -> 206), такие ответы кэшировать нельзя.
// Поэтому кэшируем полный файл по URL и отдаём его целиком.
async function cacheFirstAudio(request) {
  const cache = await caches.open(AUDIO_CACHE);
  const cached = await cache.match(request.url);
  if (cached) return cached;

  const response = await fetch(request.url);
  if (response.ok) {
    cache.put(request.url, response.clone());
  }
  return response;
}

// Динамическая серверная озвучка (/api/tts) хранится отдельно с LRU-лимитом, не вытесняя уроки.
async function cacheFirstTts(request) {
  const cache = await caches.open(TTS_CACHE);
  const cached = await cache.match(request.url);
  if (cached) return cached;

  const response = await fetch(request.url);
  if (response.ok) {
    await cache.put(request.url, response.clone());
    trimCache(TTS_CACHE, MAX_TTS_ENTRIES);
  }
  return response;
}

// Хешированные чанки Next.js неизменяемы: cache-first
async function cacheFirstStatic(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok) {
    await cache.put(request, response.clone());
    trimCache(STATIC_CACHE, MAX_STATIC_ENTRIES);
  }
  return response;
}

// Остальное (manifest, иконки): stale-while-revalidate
async function staleWhileRevalidate(request) {
  const cache = await caches.open(PAGES_CACHE);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => cached || Response.error());
  return cached || network;
}

function getSnapshotUrl() {
  return new URL('__progress_snapshot.json', self.registration.scope).href;
}

async function readProgressSnapshot() {
  try {
    const cache = await caches.open(META_CACHE);
    const res = await cache.match(getSnapshotUrl());
    if (!res) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function writeProgressSnapshot(snapshot) {
  try {
    const cache = await caches.open(META_CACHE);
    await cache.put(
      getSnapshotUrl(),
      new Response(JSON.stringify(snapshot), {
        headers: { 'Content-Type': 'application/json' },
      })
    );
  } catch {
    // Ignore cache quota failures
  }
}

function formatSwLocalIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function diffSwCalendarDays(fromIso, toIso) {
  const re = /^(\d{4})-(\d{2})-(\d{2})$/;
  const m1 = re.exec(fromIso || '');
  const m2 = re.exec(toIso || '');
  if (!m1 || !m2) return 0;
  const u1 = Date.UTC(Number(m1[1]), Number(m1[2]) - 1, Number(m1[3]));
  const u2 = Date.UTC(Number(m2[1]), Number(m2[2]) - 1, Number(m2[3]));
  return Math.round((u2 - u1) / 86400000);
}

function formatSwRuDays(count) {
  const abs = Math.abs(Math.trunc(count));
  const mod100 = abs % 100;
  const mod10 = abs % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} дней`;
  if (mod10 === 1) return `${count} день`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} дня`;
  return `${count} дней`;
}

async function handleDailyPeriodicSync() {
  const snapshot = await readProgressSnapshot();
  if (!snapshot || !snapshot.enabled) return;

  const now = new Date();
  const nowIso = formatSwLocalIsoDate(now);
  if (snapshot.lastNotifiedDate === nowIso) return;

  const parts = String(snapshot.reminderTime || '19:00').split(':');
  const targetH = Number(parts[0]);
  const targetM = Number(parts[1]);
  const targetMinutes =
    (Number.isFinite(targetH) ? targetH : 19) * 60 +
    (Number.isFinite(targetM) ? targetM : 0);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const isPastReminder = nowMinutes >= targetMinutes;

  const todayDone =
    snapshot.todayDate === nowIso ? Number(snapshot.todayExercisesDone || 0) : 0;
  const goal = Math.max(1, Number(snapshot.dailyGoalExercises || 10));
  const remaining = Math.max(0, goal - todayDone);
  const dueSrsCount = Number(snapshot.dueSrsCount || 0);
  const streakDays = Number(snapshot.streakDays || 0);

  const missedDays = snapshot.lastActivityDate
    ? Math.max(0, diffSwCalendarDays(snapshot.lastActivityDate, nowIso) - 1)
    : 0;

  const shouldNotify =
    (remaining > 0 && (isPastReminder || missedDays >= 1)) ||
    (dueSrsCount > 0 && isPastReminder);

  if (!shouldNotify) return;

  let title = `🦉 Czas na polski! Серия: ${streakDays} дн.`;
  if (missedDays >= 1) {
    title = `📉 Пропущено ${formatSwRuDays(missedDays)} подряд! Пора вернуться к польскому`;
  }

  const bodyParts = [];
  if (remaining > 0) {
    bodyParts.push(`Осталось на сегодня: ${remaining} упр.`);
  }
  if (dueSrsCount > 0) {
    bodyParts.push(`Повторить SRS: ${dueSrsCount} сл.`);
  }

  const iconUrl = new URL('icon-192.png', self.registration.scope).href;
  await self.registration.showNotification(title, {
    body: bodyParts.join(' • '),
    icon: iconUrl,
    badge: iconUrl,
    tag: 'polish-daily-missed-progress',
    data: { url: self.registration.scope },
  });

  await writeProgressSnapshot({
    ...snapshot,
    lastNotifiedDate: nowIso,
  });

  try {
    const badgeCount = (remaining > 0 ? 1 : 0) + (dueSrsCount > 0 ? 1 : 0);
    if (self.navigator && typeof self.navigator.setAppBadge === 'function') {
      if (badgeCount > 0) {
        await self.navigator.setAppBadge(badgeCount);
      } else if (typeof self.navigator.clearAppBadge === 'function') {
        await self.navigator.clearAppBadge();
      }
    }
  } catch {
    // Ignore unsupported badge errors in SW
  }
}

self.addEventListener('message', (event) => {
  // Чанки первого визита загружаются до того, как SW берёт страницу под контроль —
  // страница присылает их список, чтобы офлайн работал уже после первого посещения.
  if (event.data && event.data.type === 'CACHE_URLS' && Array.isArray(event.data.urls)) {
    event.waitUntil(
      caches.open(STATIC_CACHE)
        .then((cache) => cache.addAll(event.data.urls))
        .catch((err) => console.warn('Caching loaded assets failed:', err))
    );
  } else if (event.data && event.data.type === 'SYNC_PROGRESS_SNAPSHOT' && event.data.snapshot) {
    event.waitUntil(writeProgressSnapshot(event.data.snapshot));
  }
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'daily-progress-check') {
    event.waitUntil(handleDailyPeriodicSync());
  }
});

self.addEventListener('push', (event) => {
  event.waitUntil(
    (async () => {
      let payload = {
        title: '🦉 Czas na polski!',
        body: 'Пора повторить слова и закрыть дневную цель.',
        tag: 'polish-daily-missed-progress',
        url: self.registration.scope,
        profileId: undefined,
        badgeCount: undefined,
      };
      if (event.data) {
        try {
          const parsed = event.data.json();
          payload = { ...payload, ...parsed };
        } catch {
          const text = event.data.text();
          if (text) payload.body = text;
        }
      }

      const iconUrl = new URL('icon-192.png', self.registration.scope).href;
      await self.registration.showNotification(payload.title, {
        body: payload.body,
        icon: iconUrl,
        badge: iconUrl,
        tag: payload.tag || 'polish-daily-missed-progress',
        data: {
          url: payload.url || self.registration.scope,
          profileId: payload.profileId,
        },
      });

      if (typeof payload.badgeCount === 'number' && self.navigator) {
        try {
          if (payload.badgeCount > 0 && typeof self.navigator.setAppBadge === 'function') {
            await self.navigator.setAppBadge(payload.badgeCount);
          } else if (payload.badgeCount <= 0 && typeof self.navigator.clearAppBadge === 'function') {
            await self.navigator.clearAppBadge();
          }
        } catch {
          // Ignore badge errors
        }
      }
    })()
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const notifData = event.notification.data || {};
  const targetUrl = notifData.url || self.registration.scope;
  const profileId =
    typeof notifData.profileId === 'string' && notifData.profileId
      ? notifData.profileId
      : null;

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((windowClients) => {
        for (const client of windowClients) {
          if (client.url.startsWith(self.location.origin) && 'focus' in client) {
            if (profileId) {
              try {
                client.postMessage({ type: 'SWITCH_PROFILE', profileId });
              } catch {
                // Ignore client messaging failure
              }
            }
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl);
        }
      })
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Только свои ресурсы (не chrome-extension:, не сторонние домены)
  if (url.origin !== self.location.origin) return;

  if (url.pathname === '/api/tts' || url.pathname.endsWith('/api/tts')) {
    event.respondWith(cacheFirstTts(request));
    return;
  }
  if (url.pathname.startsWith('/api/') || url.pathname.includes('/api/')) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstPage(request));
  } else if (url.pathname.endsWith('.mp3')) {
    event.respondWith(cacheFirstAudio(request));
  } else if (url.pathname.includes('/_next/static/')) {
    event.respondWith(cacheFirstStatic(request));
  } else {
    event.respondWith(staleWhileRevalidate(request));
  }
});
