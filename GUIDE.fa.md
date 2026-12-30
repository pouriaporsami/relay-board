# Relay

فایل demo.html را مستقیم در مرورگر باز کن.

فایل app/page.tsx را از تابع App شروع کن. state ورودی‌ها را پیدا کن، سپس رخداد کلیک و خروجی JSX را دنبال کن. قواعد چیدمان در app/styles.css است. برای اجرای سورس با Node نسخه ۲۲ یا جدیدتر دستورهای npm install و سپس npm run dev را داخل همین پوشه بزن. روی localhost:3000 تغییرت را ببین. دمو یک نسخه ثابت است و با ویرایش سورس تغییر نمی‌کند.

## تمرین جلسه مصاحبه

با کشیدن و سپس با صفحه‌کلید وضعیت را عوض کن. تابع انتقال را توضیح بده و برای ستون در حال انجام محدودیت ظرفیت بگذار.

## ارائه در ۹۰ ثانیه

ابتدا مسئله را با یک مثال بیان کن، مسیر بالا را نشان بده و به یک تصمیم فنی و محدودیتش اشاره کن. بعد کد همان قسمت را باز کن. تغییر شخصی خودت را جدا از کار تولیدشده با کمک هوش مصنوعی معرفی کن.

**سؤال پیشنهادی کارفرما** — Move work from planning to delivery on a persistent Kanban board.

**نکته برای پاسخ انگلیسی** — The select and drag handlers share a single transition. Editing uses the same ID, so updates cannot create duplicates.

**معیار بازبینی** — Create a task, drag it to Done, reload and delete it. Check the same transition using the select control.

**نتیجه اجرای نمونه** — A production build completed with preinstalled packages. The browser scenario passed in Chrome with a desktop layout check at 1280px and a mobile width check at 390px. A clean registry install was not tested.
