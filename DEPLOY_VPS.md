# 🚀 Деплой приложения на ваш OVH VPS (`zacznijmy-mowic-po-polsku.duckdns.org`)

Эта инструкция рассчитана на **Ubuntu 26.04 (2 vCores / 4 GB RAM / 40 GB SSD, IP `57.129.120.83`)** с бесплатным доменом DuckDNS **`zacznijmy-mowic-po-polsku.duckdns.org`** и автоматическим HTTPS.

> Приложение по умолчанию слушает локальный порт `127.0.0.1:3010` (можно переопределить через `APP_PORT`), поэтому оно безопасно сосуществует с другими проектами на этом же сервере (например, `slovo-dom.duckdns.org`). Скрипт установки аккуратно дописывает блок в `/etc/caddy/Caddyfile`, не стирая существующие домены, а если у вас уже работает **Nginx** или **Apache**, не ставит Caddy и печатает готовый конфиг для Nginx + Certbot.

---

## Установка на Ubuntu: `systemd` + `Caddy` / `Nginx` (без Docker)

Docker **не обязателен**: на чистой Ubuntu сервер работает нативно на **Node.js 22** (со встроенным `node:sqlite`), системном сервисе `systemd`, небольшом `.venv` для `edge-tts` и reverse proxy для бесплатного HTTPS.

### 1. Подключитесь по SSH и откройте порты 80 и 443

```bash
ssh ubuntu@57.129.120.83
# или по домену:
ssh ubuntu@zacznijmy-mowic-po-polsku.duckdns.org
```

Если включён `ufw`:
```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 443/udp
sudo ufw enable
```
*(Также убедитесь в панели OVH Cloud, что входящий трафик на порты 80 и 443 не заблокирован сетевым фаерволом OVH.)*

### 2. Установка одной командой (из домашней папки `~`)

```bash
cd ~
curl -fsSL https://raw.githubusercontent.com/Tima4uk/zacznijmy-mowic-po-polsku/main/scripts/setup-ubuntu-vps.sh -o setup-polski.sh
sudo bash setup-polski.sh zacznijmy-mowic-po-polsku.duckdns.org
```

Скрипт `setup-polski.sh` сам клонирует репозиторий в `/opt/zacznijmy-mowic-po-polsku`, поставит Node 22, `.venv` + `edge-tts`, соберёт фронтенд/бэкенд и запустит `polski-app.service` на `127.0.0.1:3010`, после чего настроит Caddy или подскажет блок для Nginx.

После установки проверьте:
```bash
curl -s http://127.0.0.1:3010/api/health
sudo systemctl status polski-app
```

Через 15–30 секунд приложение откроется по адресу:
**`https://zacznijmy-mowic-po-polsku.duckdns.org`**

<details>
<summary>Если на VPS для других доменов уже используется Nginx + Certbot</summary>

Скрипт установки увидит активный `nginx`, не будет ставить Caddy и выведет готовый server-блок. Сохраните его, например, в `/etc/nginx/sites-available/zacznijmy-mowic-po-polsku`:

```nginx
server {
    listen 80;
    server_name zacznijmy-mowic-po-polsku.duckdns.org;

    client_max_body_size 10M;

    location / {
        proxy_pass http://127.0.0.1:3010;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Затем включите сайт и выпустите SSL-сертификат:
```bash
sudo ln -s /etc/nginx/sites-available/zacznijmy-mowic-po-polsku /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d zacznijmy-mowic-po-polsku.duckdns.org
```

</details>

### Полезные команды на Ubuntu

```bash
# Статус приложения и логи в реальном времени
sudo systemctl status polski-app
sudo journalctl -u polski-app -f

# Обновить приложение до свежей версии из Git (занимает ~5 секунд)
cd /opt/zacznijmy-mowic-po-polsku
git pull origin main
npm ci
npm run build:vps
sudo systemctl restart polski-app

# Быстрый бэкап базы SQLite
cp /opt/zacznijmy-mowic-po-polsku/data/polski.sqlite ~/polski-backup-$(date +%F).sqlite
```

*(Поскольку у вашего OVH VPS статический IP `57.129.120.83`, настраивать cron-обновление IP в DuckDNS не нужно.)*

---

## Что появляется после запуска на VPS

1. **Облачная синхронизация (SQLite):**
   - Откройте **Профиль** → **Облачная синхронизация (VPS)** → нажмите **Создать код** (или введите свой от 8 символов) и включите синхронизацию.
   - Введите этот же код на втором устройстве (телефон / ноутбук) — весь прогресс, карточки SRS, статистика ошибок и личные слова автоматически объединятся без потерь.
2. **Фоновые уведомления Web Push (VAPID):**
   - Откройте приложение с `https://zacznijmy-mowic-po-polsku.duckdns.org` (на iPhone/iPad предварительно добавьте PWA «На экран Домой»).
   - Нажмите на колокольчик в шапке → включите **Ежедневное браузерное напоминание** и нажмите **Проверить уведомление (Тест)**.
   - Сервер сам проверяет расписание каждую минуту с учётом вашего часового пояса и присылает пуш о пропущенных днях и карточках SRS даже при закрытом браузере.
3. **Нейроозвучка личных слов (`Edge-TTS`):**
   - Любое слово, добавленное в раздел **«Мои личные слова»**, автоматически озвучивается сервером голосом `pl-PL-ZofiaNeural` и кэшируется на SSD (в том числе для последующего офлайн-доступа в PWA).
4. **AI-распознавание польской речи (`/api/stt`), разбор B1 (`/api/evaluate`) и живой диалог (`/api/ai/*`):**
   - Поддерживаются **Groq Cloud** (бесплатный тариф без карты: `whisper-large-v3-turbo` для речи + `openai/gpt-oss-120b` для JSON) и **Google Gemini** (`AIza...` или `AQ...`).
   - Пока в `.env` нет ни одного ключа, AI-кнопки в интерфейсе полностью скрыты. Как только вы добавите ключ и перезапустите `polski-app`, все AI-функции появятся в приложении автоматически без пересборки фронтенда.

### Как включить AI (`/api/stt` + `/api/evaluate`) на VPS

#### Вариант 1 (рекомендуемый бесплатный): Groq Cloud без банковской карты
1. Зарегистрируйтесь на [console.groq.com](https://console.groq.com) и создайте ключ (`gsk_...`).
2. Добавьте его в `/opt/zacznijmy-mowic-po-polsku/.env` на сервере (ключ хранится только на VPS и никогда не попадает в браузер или Git):
   ```bash
   cat <<'EOF' | sudo -u ubuntu tee /opt/zacznijmy-mowic-po-polsku/.env >/dev/null
   GROQ_API_KEY=gsk_ВАШ_КЛЮЧ
   GROQ_MODEL=openai/gpt-oss-120b
   GROQ_STT_MODEL=whisper-large-v3-turbo
   EOF
   chmod 600 /opt/zacznijmy-mowic-po-polsku/.env
   sudo systemctl restart polski-app
   ```

#### Вариант 2: Google Gemini (или оба ключа сразу с авто-фоллбэком)
Поддерживаются как стандартные ключи **Google AI Studio** (`AIza...`), так и ключи **Vertex AI Express Mode** (`AQ....`) — эндпоинт определяется автоматически. Если указать оба ключа (`GROQ_API_KEY` и `GEMINI_API_KEY`), сервер по умолчанию пойдёт в Groq и автоматически переключится на Gemini при лимите `429` (можно управлять через `AI_PROVIDER=auto|groq|gemini`):
   ```bash
   GEMINI_API_KEY=ВАШ_КЛЮЧ_GEMINI
   GEMINI_MODEL=gemini-3.8-flash
   ```
3. Проверьте, что всё включилось (`"stt":true,"aiEvaluate":true,"aiProvider":"groq"`):
   ```bash
   curl -s http://127.0.0.1:3010/api/health
   ```

### Дополнительные настройки безопасности и кэша в `.env` (опционально)

Все параметры ниже можно добавить в `/opt/zacznijmy-mowic-po-polsku/.env` и перезапустить сервис (`sudo systemctl restart polski-app`):

- `TRUST_PROXY=1` — учитывать `X-Forwarded-For` от Caddy/Nginx при подсчёте лимитов запросов по IP (без этого флага заголовок игнорируется для защиты от спуфинга).
- `REQUIRE_AI_AUTH=1` — требовать `Authorization: Bearer <syncKey>` на всех AI-маршрутах (`/api/stt`, `/api/evaluate`, `/api/ai/*`).
- `ALLOWED_SYNC_KEYS=pl-...,pl-...` — белый список кодов синхронизации (если задан, неразрешённые ключи получают `403`, а AI-авторизация включается автоматически).
- `AI_RATE_LIMIT_PER_MIN=15` — отдельный лимит AI-запросов в минуту на один IP (по умолчанию `15`).
- `CORS_ORIGIN=https://zacznijmy-mowic-po-polsku.duckdns.org` — список разрешённых origin через запятую (по умолчанию `*`).
- `TTS_CACHE_MAX_FILES=500` и `TTS_CACHE_MAX_MB=50` — лимит LRU-кэша MP3 для `/api/tts` на диске VPS.

---

## Автодеплой из GitHub Actions (по желанию)

В настройках GitHub-репозитория (*Settings → Secrets and variables → Actions*) добавьте:
- **Variable:** `VPS_DEPLOY_ENABLED` = `true`
- **Secrets:**
  - `VPS_HOST` = `zacznijmy-mowic-po-polsku.duckdns.org` (или `57.129.120.83`)
  - `VPS_USER` = ваш SSH-пользователь (`ubuntu`)
  - `VPS_SSH_KEY` = приватный SSH-ключ для входа на VPS

*(Для `ubuntu` без ввода пароля при автодеплое добавьте на сервере разрешение `sudo -n systemctl restart polski-app`, например через `sudo visudo -f /etc/sudoers.d/polski-app`.)*
