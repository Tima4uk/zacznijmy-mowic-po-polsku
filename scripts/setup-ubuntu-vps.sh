#!/usr/bin/env bash
set -euo pipefail

# Native Ubuntu 24.04 / 26.04 setup for Zacznijmy mowic po polsku (NO Docker required).
# Supports running both from inside a cloned repo AND standalone (curl ... | sudo bash).
# Installs: Node.js 22 (built-in SQLite), Python venv + edge-tts, systemd service,
# and safely configures Caddy (or prints Nginx instructions if Nginx/Apache is already running).

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_URL="${REPO_URL:-https://github.com/Tima4uk/zacznijmy-mowic-po-polsku.git}"
DOMAIN="${1:-${VPS_DOMAIN:-zacznijmy-mowic-po-polsku.duckdns.org}}"
APP_PORT="${APP_PORT:-3010}"
APP_USER="${SUDO_USER:-$USER}"
APP_GROUP="$(id -gn "$APP_USER")"

if [ -n "${APP_DIR:-}" ]; then
  :
elif [ -f "$SCRIPT_DIR/../package.json" ]; then
  APP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
else
  APP_DIR="/opt/zacznijmy-mowic-po-polsku"
fi

echo "==> [1/6] Installing base packages (curl, git, python3-venv)..."
sudo apt-get update
sudo apt-get install -y curl ca-certificates git python3 python3-venv

if [ ! -f "$APP_DIR/package.json" ]; then
  echo "==> Cloning repository into $APP_DIR..."
  sudo mkdir -p "$APP_DIR"
  sudo chown "$APP_USER:$APP_GROUP" "$APP_DIR"
  if [ "${EUID:-$(id -u)}" -eq 0 ] && [ "$APP_USER" != "root" ]; then
    sudo -u "$APP_USER" git clone "$REPO_URL" "$APP_DIR"
  else
    git clone "$REPO_URL" "$APP_DIR"
  fi
fi

echo "==> [2/6] Checking Node.js >= 22..."
NODE_MAJOR=0
if command -v node >/dev/null 2>&1; then
  NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
fi
if [ "$NODE_MAJOR" -lt 22 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
echo "    Using Node.js $(node -v)"

echo "==> [3/6] Setting up Python venv with edge-tts..."
cd "$APP_DIR"
python3 -m venv "$APP_DIR/.venv"
"$APP_DIR/.venv/bin/pip" install --upgrade pip edge-tts

echo "==> [4/6] Installing npm dependencies and building app + server..."
npm ci
npm run build:vps
mkdir -p "$APP_DIR/data"

if [ "${EUID:-$(id -u)}" -eq 0 ] && [ "$APP_USER" != "root" ]; then
  chown -R "$APP_USER:$APP_GROUP" "$APP_DIR"
fi

echo "==> [5/6] Configuring systemd service (polski-app.service on 127.0.0.1:$APP_PORT)..."
sudo tee /etc/systemd/system/polski-app.service >/dev/null <<EOF
[Unit]
Description=Zacznijmy mowic po polsku (Node 22 + SQLite + TTS + Web Push)
After=network.target

[Service]
Type=simple
User=$APP_USER
Group=$APP_GROUP
WorkingDirectory=$APP_DIR
EnvironmentFile=-$APP_DIR/.env
Environment=NODE_ENV=production
Environment=PORT=$APP_PORT
Environment=HOST=127.0.0.1
Environment=DATA_DIR=$APP_DIR/data
Environment=STATIC_DIR=$APP_DIR/out
Environment=EDGE_TTS_BIN=$APP_DIR/.venv/bin/edge-tts
Environment=VAPID_SUBJECT=mailto:admin@$DOMAIN
ExecStart=/usr/bin/env node dist-server/index.mjs
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable --now polski-app
sudo systemctl restart polski-app

echo "==> [6/6] Checking reverse proxy for HTTPS ($DOMAIN -> 127.0.0.1:$APP_PORT)..."
if sudo systemctl is-active --quiet nginx || sudo systemctl is-active --quiet apache2; then
  echo "    Detected active nginx or apache2 — skipping Caddy so existing sites are untouched."
  echo ""
  echo "polski-app.service is running on http://127.0.0.1:$APP_PORT"
  echo "Add this Nginx server block and enable HTTPS with Certbot:"
  echo ""
  cat <<EOF
server {
    listen 80;
    server_name $DOMAIN;

    client_max_body_size 10M;

    location / {
        proxy_pass http://127.0.0.1:$APP_PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF
  echo ""
  echo "Then run: sudo nginx -t && sudo systemctl reload nginx && sudo certbot --nginx -d $DOMAIN"
else
  if ! command -v caddy >/dev/null 2>&1; then
    sudo apt-get install -y caddy
  fi

  if [ -f /etc/caddy/Caddyfile ] && grep -Fq "$DOMAIN" /etc/caddy/Caddyfile; then
    echo "    /etc/caddy/Caddyfile already contains $DOMAIN — leaving unchanged."
  elif [ -f /etc/caddy/Caddyfile ] && grep -qE '^[[:space:]]*[A-Za-z0-9.-]+\.[A-Za-z]{2,}[[:space:]]*\{' /etc/caddy/Caddyfile; then
    echo "    Existing domain block found in /etc/caddy/Caddyfile — appending $DOMAIN..."
    sudo tee -a /etc/caddy/Caddyfile >/dev/null <<EOF

$DOMAIN {
    encode zstd gzip
    reverse_proxy 127.0.0.1:$APP_PORT
}
EOF
  else
    sudo tee /etc/caddy/Caddyfile >/dev/null <<EOF
$DOMAIN {
    encode zstd gzip
    reverse_proxy 127.0.0.1:$APP_PORT
}
EOF
  fi

  sudo caddy validate --config /etc/caddy/Caddyfile
  sudo systemctl enable --now caddy
  sudo systemctl reload-or-restart caddy
  echo ""
  echo "Done! App should be live at: https://$DOMAIN"
fi

echo ""
echo "Useful commands:"
echo "  curl -s http://127.0.0.1:$APP_PORT/api/health"
echo "  sudo systemctl status polski-app"
echo "  sudo journalctl -u polski-app -f"
