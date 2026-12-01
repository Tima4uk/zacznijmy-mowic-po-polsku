#!/usr/bin/env bash
set -euo pipefail

# Native Ubuntu 24.04 / 26.04 setup for Zacznijmy mowic po polsku (NO Docker required).
# Installs: Node.js 22 (includes built-in SQLite), Python venv + edge-tts, Caddy (HTTPS), and systemd service.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="${APP_DIR:-$(cd "$SCRIPT_DIR/.." && pwd)}"
DOMAIN="${VPS_DOMAIN:-vps-cf537829.vps.ovh.net}"
APP_USER="${SUDO_USER:-$USER}"
APP_GROUP="$(id -gn "$APP_USER")"

echo "==> [1/6] Installing system packages (curl, git, python3-venv, caddy)..."
sudo apt-get update
sudo apt-get install -y curl ca-certificates git python3 python3-venv caddy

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
  chown -R "$APP_USER:$APP_GROUP" "$APP_DIR/.venv" "$APP_DIR/data" "$APP_DIR/out" "$APP_DIR/dist-server" "$APP_DIR/node_modules"
fi

echo "==> [5/6] Configuring systemd service (polski-app.service)..."
sudo tee /etc/systemd/system/polski-app.service >/dev/null <<EOF
[Unit]
Description=Zacznijmy mowic po polsku (Node 22 + SQLite + TTS + Web Push)
After=network.target

[Service]
Type=simple
User=$APP_USER
Group=$APP_GROUP
WorkingDirectory=$APP_DIR
Environment=NODE_ENV=production
Environment=PORT=3000
Environment=HOST=127.0.0.1
Environment=DATA_DIR=$APP_DIR/data
Environment=STATIC_DIR=$APP_DIR/out
Environment=EDGE_TTS_BIN=$APP_DIR/.venv/bin/edge-tts
ExecStart=/usr/bin/env node dist-server/index.mjs
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

echo "==> [6/6] Configuring Caddy for HTTPS ($DOMAIN)..."
sudo tee /etc/caddy/Caddyfile >/dev/null <<EOF
$DOMAIN {
    encode zstd gzip
    reverse_proxy 127.0.0.1:3000
}
EOF

sudo systemctl daemon-reload
sudo systemctl enable --now polski-app
sudo systemctl restart polski-app
sudo systemctl reload-or-restart caddy

echo ""
echo "Done! App should be live at: https://$DOMAIN"
echo "Useful commands:"
echo "  sudo systemctl status polski-app"
echo "  sudo journalctl -u polski-app -f"
echo "  sudo systemctl status caddy"
