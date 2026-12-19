#!/usr/bin/env bash
# Tazari Brothers — daily backup of the inquiry data folder.
#
#   /var/www/tazari/deploy/backup.sh
#
# Writes /var/backups/tazari/inquiries-YYYY-MM-DD_HHMM.tar.gz and deletes
# backups older than 7 days. Run it from cron once a day (see DEPLOY.md).

set -euo pipefail

DATA_DIR=/var/lib/tazari/data
BACKUP_DIR=/var/backups/tazari
KEEP_DAYS=7
STAMP=$(date +%Y-%m-%d_%H%M)

mkdir -p "$BACKUP_DIR"

if [ ! -d "$DATA_DIR" ]; then
  echo "پوشه داده پیدا نشد: $DATA_DIR"
  exit 1
fi

ARCHIVE="$BACKUP_DIR/inquiries-$STAMP.tar.gz"
tar -czf "$ARCHIVE" -C "$(dirname "$DATA_DIR")" "$(basename "$DATA_DIR")"

# keep only the last 7 days
find "$BACKUP_DIR" -type f -name 'inquiries-*.tar.gz' -mtime +"$KEEP_DAYS" -delete

echo "✔ بکاپ ساخته شد: $ARCHIVE"
echo "  تعداد بکاپ‌های موجود: $(find "$BACKUP_DIR" -type f -name 'inquiries-*.tar.gz' | wc -l)"
