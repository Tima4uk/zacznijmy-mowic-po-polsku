# 🚀 Деплой приложения на ваш OVH VPS (`vps-cf537829.vps.ovh.net`)

Эта инструкция рассчитана на **Ubuntu 26.04 (2 vCores / 4 GB RAM / 40 GB SSD)** без необходимости покупать отдельный домен: используется ваш бесплатный OVH hostname `vps-cf537829.vps.ovh.net` и автоматический HTTPS от **Caddy**.

---

## Установка на Ubuntu: `systemd` + `Caddy` (без Docker)

Docker **не обязателен**: на чистой Ubuntu сервер уже работает нативно на **Node.js 22** (со встроенным `node:sqlite`), системном сервисе `systemd`, небольшом `.venv` для `edge-tts` и нативном `Caddy` (только для бесплатного HTTPS).

### 1. Подключитесь по SSH и откройте порты 80 и 443

```bash
ssh ubuntu@vps-cf537829.vps.ovh.net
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

### 2. Установка одной командой

```bash
sudo mkdir -p /opt/zacznijmy-mowic-po-polsku
sudo chown $USER:$USER /opt/zacznijmy-mowic-po-polsku
git clone https://github.com/Tima4uk/zacznijmy-mowic-po-polsku.git /opt/zacznijmy-mowic-po-polsku
cd /opt/zacznijmy-mowic-po-polsku
bash scripts/setup-ubuntu-vps.sh
```

Скрипт `scripts/setup-ubuntu-vps.sh` сам поставит Node 22, `caddy`, `.venv` + `edge-tts`, соберёт фронтенд/бэкенд и запустит `polski-app.service` + `caddy`.

Через 15–30 секунд приложение откроется по адресу:
**`https://vps-cf537829.vps.ovh.net`**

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

---

## Что появляется после запуска на VPS

1. **Облачная синхронизация (SQLite):**
   - Откройте **Профиль** → **Облачная синхронизация (VPS)** → нажмите **Создать код** (или введите свой от 8 символов) и включите синхронизацию.
   - Введите этот же код на втором устройстве (телефон / ноутбук) — весь прогресс, карточки SRS, статистика ошибок и личные слова автоматически объединятся без потерь.
2. **Фоновые уведомления Web Push (VAPID):**
   - Откройте приложение с `https://vps-cf537829.vps.ovh.net` (на iPhone/iPad предварительно добавьте PWA «На экран Домой»).
   - Нажмите на колокольчик в шапке → включите **Ежедневное браузерное напоминание** и нажмите **Проверить уведомление (Тест)**.
   - Сервер сам проверяет расписание каждую минуту с учётом вашего часового пояса и присылает пуш о пропущенных днях и карточках SRS даже при закрытом браузере.
3. **Нейроозвучка личных слов (`Edge-TTS`):**
   - Любое слово, добавленное в раздел **«Мои личные слова»**, автоматически озвучивается сервером голосом `pl-PL-ZofiaNeural` и кэшируется на SSD (в том числе для последующего офлайн-доступа в PWA).

---

## Автодеплой из GitHub Actions (по желанию)

В настройках GitHub-репозитория (*Settings → Secrets and variables → Actions*) добавьте:
- **Variable:** `VPS_DEPLOY_ENABLED` = `true`
- **Secrets:**
  - `VPS_HOST` = `vps-cf537829.vps.ovh.net`
  - `VPS_USER` = ваш SSH-пользователь (`ubuntu`)
  - `VPS_SSH_KEY` = приватный SSH-ключ для входа на VPS

*(Для `ubuntu` без ввода пароля при автодеплое добавьте на сервере разрешение `sudo -n systemctl restart polski-app`, например через `sudo visudo -f /etc/sudoers.d/polski-app`.)*
