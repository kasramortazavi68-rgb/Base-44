#!/usr/bin/env bash
# Tazari Brothers — update the live site from git.
#
#   sudo -u tazari /var/www/tazari/deploy/deploy.sh
#
# Pulls the latest code, installs dependencies, rebuilds the frontend and
# reloads the API. The data folder (/var/lib/tazari/data) is never touched.

set -euo pipefail

APP_DIR=/var/www/tazari
BRANCH=main

cd "$APP_DIR"

echo "==> 1/6  دریافت آخرین کد از گیت"
git fetch origin "$BRANCH"
git checkout "$BRANCH" 2>/dev/null || true
git pull --ff-only origin "$BRANCH"

echo "==> 2/6  بررسی فایل تنظیمات"
if [ ! -f "$APP_DIR/.env" ]; then
  cp "$APP_DIR/.env.example" "$APP_DIR/.env"
  echo "    فایل .env ساخته شد (از روی .env.example)."
fi

echo "==> 3/6  نصب وابستگی‌های فرانت‌اند"
npm ci --no-audit --no-fund

echo "==> 4/6  ساخت نسخه تولید (dist/)"
npm run build

echo "==> 5/6  نصب وابستگی‌های API"
npm ci --prefix server --no-audit --no-fund

echo "==> 6/6  راه‌اندازی مجدد API"
pm2 startOrReload "$APP_DIR/deploy/ecosystem.config.cjs" --update-env
pm2 save

echo "✔ به‌روزرسانی تمام شد. سایت آماده است."
