# راهنمای بالا آوردن سایت روی سرور اوبونتو ۲۴٫۰۴

این راهنما برای کسی نوشته شده که برنامه‌نویس نیست. هر دستور را عیناً کپی کنید و Enter بزنید.
اگر جایی خطا دیدید، به بخش «اگر مشکلی پیش آمد» در انتها بروید.

**چه چیزی کجا قرار می‌گیرد:**

| مورد | مسیر |
|---|---|
| کد سایت | `/var/www/tazari` |
| داده استعلام‌ها | `/var/lib/tazari/data` (بیرون از پوشه کد) |
| بکاپ‌ها | `/var/backups/tazari` |
| لاگ‌ها | `/var/log/tazari` |

سرور: ۲ هسته، ۲ گیگ رم، اوبونتو ۲۴٫۰۴ — دامنه: `tazaritrading.com` و `www.tazaritrading.com`

> دستورهای این راهنما برای کاربر `root` نوشته شده‌اند (کاربر پیش‌فرض بیشتر سرورها).
> اگر با کاربر دیگری وارد شدید، قبل از هر دستور `sudo` بگذارید.

---

## قدم ۱ — ورود به سرور

از کامپیوتر خودتان (ترمینال مک/لینوکس یا PowerShell در ویندوز):

```bash
ssh root@SERVER_IP
```

به‌جای `SERVER_IP` آی‌پی سروری را بگذارید که خریدید. بار اول رمز را می‌پرسد.

---

## قدم ۲ — به‌روزرسانی و نصب نرم‌افزارهای لازم

```bash
apt update && apt upgrade -y
apt install -y nginx git curl ufw tar
```

نصب Node.js نسخه ۲۲:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs
```

بررسی نصب:

```bash
node -v      # باید v22.x.x چاپ شود
```

نصب PM2 (مدیریت اجرای دائمی API):

```bash
npm install -g pm2
```

---

## قدم ۳ — باز کردن پورت‌های فایروال

```bash
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
ufw status
```

خروجی باید نشان دهد فقط سه پورت `22`، `80` و `443` باز هستند (`ALLOW`).
اگر پورت SSH شما عدد دیگری است، آن را به‌جای ۲۲ بگذارید، وگرنه دسترسی‌تان قطع می‌شود.

---

## قدم ۴ — ساخت پوشه‌های داده و لاگ

```bash
mkdir -p /var/lib/tazari/data /var/backups/tazari /var/log/tazari
chmod 750 /var/lib/tazari/data
```

این پوشه بیرون از کد سایت است، پس با هر آپدیت سایت دست‌نخورده می‌ماند.

---

## قدم ۵ — گرفتن کد سایت از گیت

```bash
mkdir -p /var/www
cd /var/www
git clone --branch main https://github.com/kasramortazavi68-rgb/Base-44.git tazari
cd /var/www/tazari
```

**اگر مخزن خصوصی (private) است**، دستور بالا رمز می‌خواهد و کار نمی‌کند. در این حالت:
در گیت‌هاب یک توکن دسترسی (Fine-grained token) با دسترسی فقط‌خواندنِ همین مخزن بسازید
(Settings → Developer settings → Personal access tokens) و به این شکل کلون کنید:

```bash
git clone --branch main https://TOKEN@github.com/kasramortazavi68-rgb/Base-44.git tazari
```

به‌جای `TOKEN` مقدار توکن را بگذارید. سپس دسترسی فایل تنظیمات گیت را محدود کنید:

```bash
chmod 600 /var/www/tazari/.git/config
```

---

## قدم ۶ — فایل تنظیمات

```bash
cd /var/www/tazari
cp .env.example .env
```

اگر می‌خواهید پورت یا مسیر داده را تغییر دهید:

```bash
nano .env
```

ذخیره: `Ctrl+O` بعد `Enter`، خروج: `Ctrl+X`.
مقادیر پیش‌فرض درست هستند و نیازی به تغییر ندارند. **هیچ رمزی در این فایل نیست.**

---

## قدم ۷ — نصب وابستگی‌ها و ساخت سایت

```bash
cd /var/www/tazari
npm ci
npm run build
cd server && npm ci && cd ..
```

در پایان باید پوشه `dist` ساخته شده باشد. بررسی:

```bash
ls /var/www/tazari/dist
```

---

## قدم ۸ — اجرای دائمی API با PM2

```bash
pm2 start /var/www/tazari/deploy/ecosystem.config.cjs
pm2 save
pm2 startup
```

دستور آخر یک خط دستور چاپ می‌کند که با `sudo` شروع می‌شود؛ **همان را کپی و اجرا کنید**
تا API بعد از ری‌استارت سرور هم خودکار بالا بیاید.

بررسی سلامت API:

```bash
pm2 status
curl http://127.0.0.1:4000/api/health
```

باید `{"ok":true}` چاپ شود.

---

## قدم ۹ — تنظیم Nginx

```bash
cp /var/www/tazari/deploy/nginx/tazaritrading.conf /etc/nginx/sites-available/tazaritrading.conf
ln -sf /etc/nginx/sites-available/tazaritrading.conf /etc/nginx/sites-enabled/tazaritrading.conf
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

`nginx -t` باید بگوید `syntax is ok` و `test is successful`.

---

## قدم ۱۰ — تست با آی‌پی (بدون دامنه و بدون SSL)

در مرورگر کامپیوتر خودتان باز کنید:

```
http://SERVER_IP
```

سایت باید کامل بالا بیاید. فرم استعلام را هم یک‌بار تست کنید و بعد بررسی کنید که ذخیره شده:

```bash
cat /var/lib/tazari/data/inquiries.json
```

> نکته: در این مرحله منوی سایت و لینک‌ها ممکن است به دامنه اشاره کنند؛ این طبیعی است.

---

## قدم ۱۱ — وصل کردن دامنه

در پنل دامنه‌تان (جایی که دامنه را خریدید) این دو رکورد را بسازید:

| نوع | نام | مقدار |
|---|---|---|
| A | `@` | `SERVER_IP` |
| A | `www` | `SERVER_IP` |

تا وقتی این رکوردها ساخته نشوند، گرفتن SSL در قدم بعد انجام نمی‌شود.
معمولاً بین ۱۰ دقیقه تا چند ساعت طول می‌کشد. بررسی:

```bash
ping tazaritrading.com
```

باید آی‌پی سرور را برگرداند.

---

## قدم ۱۲ — گرفتن SSL رایگان (https)

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d tazaritrading.com -d www.tazaritrading.com
```

در سؤال‌ها:
- ایمیل خودتان را وارد کنید (برای هشدار انقضای گواهی).
- شرایط را با `A` قبول کنید.
- سؤال «هدایت به https» را `2` (Redirect) انتخاب کنید.

حالا باز کنید: `https://tazaritrading.com` — باید قفل سبز/خاکستری کنار آدرس باشد.

تست تمدید خودکار (گواهی هر ۹۰ روز خودش تمدید می‌شود):

```bash
certbot renew --dry-run
```

---

## قدم ۱۳ — بکاپ روزانه خودکار

اول دسترسی اجرا به اسکریپت‌ها بدهید و یک‌بار دستی تست کنید:

```bash
chmod +x /var/www/tazari/deploy/deploy.sh /var/www/tazari/deploy/backup.sh
/var/www/tazari/deploy/backup.sh
ls -lh /var/backups/tazari
```

بعد زمان‌بندی روزانه (هر شب ساعت ۳):

```bash
crontab -e
```

اگر پرسید کدام ویرایشگر، عدد `1` (nano) را بزنید و این خط را به انتهای فایل اضافه کنید:

```
0 3 * * * /var/www/tazari/deploy/backup.sh >> /var/log/tazari/backup.log 2>&1
```

ذخیره و خروج: `Ctrl+O`، `Enter`، `Ctrl+X`.

بکاپ‌های ۷ روز اخیر نگه داشته می‌شوند و قدیمی‌ترها خودکار پاک می‌شوند.

**بازگرداندن یک بکاپ** (اگر لازم شد):

```bash
tar -xzf /var/backups/tazari/inquiries-2026-01-01_0300.tar.gz -C /var/lib/tazari
pm2 restart tazari-api
```

---

## قدم ۱۴ — آپدیت سایت در آینده

هر وقت تغییری در کد دادید، فقط این یک دستور:

```bash
/var/www/tazari/deploy/deploy.sh
```

این اسکریپت خودش کد را می‌گیرد، وابستگی‌ها را نصب می‌کند، سایت را می‌سازد و API را ریلود می‌کند.
داده استعلام‌ها دست نمی‌خورد.

---

## قدم ۱۵ — دستورهای روزمره

| کار | دستور |
|---|---|
| وضعیت API | `pm2 status` |
| لاگ زنده API | `pm2 logs tazari-api` |
| ری‌استارت API | `pm2 restart tazari-api` |
| لاگ خطای Nginx | `tail -f /var/log/nginx/tazari.error.log` |
| دیدن استعلام‌ها | `cat /var/lib/tazari/data/inquiries.json` |
| بکاپ فوری | `/var/www/tazari/deploy/backup.sh` |

---

## اگر مشکلی پیش آمد

**سایت باز نمی‌شود یا خطای 502 می‌دهد**
یعنی API بالا نیست:

```bash
pm2 status
pm2 logs tazari-api --lines 30
curl http://127.0.0.1:4000/api/health
```

اگر خطا داد: `pm2 restart tazari-api`. اگر باز هم نشد، ببینید پوشه
`/var/www/tazari/server/node_modules` وجود دارد (قدم ۷ را دوباره اجرا کنید).

**صفحه سفید یا 404**
نسخه ساخته‌شده وجود ندارد:

```bash
cd /var/www/tazari && npm run build && ls dist
```

**فرم استعلام کار نمی‌کند ولی بقیه سایت هست**
`curl http://127.0.0.1:4000/api/health` را بزنید. اگر جواب نداد، API خوابیده است (بالا را ببینید).

**certbot خطا می‌دهد**
معمولاً یعنی DNS هنوز آماده نیست. `ping tazaritrading.com` را چک کنید و بعد دوباره تلاش کنید.

**پورت ۸۰ اشغال است**
احتمالاً سایت پیش‌فرض Nginx هنوز فعال است:

```bash
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
```

---

## وابستگی‌های بیرونی سایت

سایت برای کار کردن به هیچ سرویس، کلید یا SDK اختصاصی نیاز ندارد و کاملاً مستقل اجرا می‌شود:

- **کد سایت و API** روی همین سرور اجرا می‌شوند؛ داده در فایل محلی `inquiries.json` ذخیره می‌شود.
- **فونت‌ها و عکس‌های محصولات** داخل خود پروژه هستند (`public/fonts` و `public/products`).
- **تنها مورد بیرونی:** یک تصویر پوستر صفحه اصلی از `images.unsplash.com` بارگذاری می‌شود
  (فقط تصویر پس‌زمینه ویدیو). اگر بخواهید کاملاً مستقل شود، آن تصویر باید دانلود و در پوشه
  `public` قرار داده شود — بگویید تا انجام شود.
- متغیر `BASE44_PUBLIC_HOST_SUFFIX` فقط مخصوص محیط پیش‌نمایش است و روی سرور نادیده گرفته می‌شود.
