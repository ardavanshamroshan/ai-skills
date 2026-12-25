# Laravel Quality

[گیت‌هاب](https://github.com/ardavanshamroshan/laravel-quality) · [English](/skills/laravel-quality) · [مجوز MIT](https://github.com/ardavanshamroshan/laravel-quality/blob/main/LICENSE)

این مجموعه را برای بازبینی و بهبود کدهای لاراول و PHP ساخته‌ام. هر یک از ده مهارت را می‌توانید جداگانه نصب کنید. برای شروع، مهارت بازبینی تغییرات را امتحان کنید. این مهارت فقط گزارش می‌دهد و قرار نیست فایل‌ها را تغییر دهد.

## نصب مهارت بازبینی

در پوشهٔ اصلی پروژه، یکی از دستورهای زیر را متناسب با ابزار خود اجرا کنید. برای این روش به Git و Node.js نیاز دارید. دستور npx ابزار [skills](https://github.com/vercel-labs/skills) را دریافت می‌کند.

**کدکس**

```bash
npx skills add ardavanshamroshan/laravel-quality --skill laravel-quality-review --agent codex
```

**کرسر**

```bash
npx skills add ardavanshamroshan/laravel-quality --skill laravel-quality-review --agent cursor
```

پس از نصب، گفت‌وگوی تازه‌ای در پروژه باز کنید. [راهنمای نصب دستی و نصب هر ده مهارت](https://github.com/ardavanshamroshan/laravel-quality#install)

## چرا آزمایش با یک سفارش کافی نیست؟

فرض کنید در حلقهٔ نمایش سفارش‌ها، نام مشتری را با `$order->customer->name` می‌خوانیم. برای یک سفارش، هم بارگذاری تنبل و هم بارگذاری پیشاپیش دو کوئری اجرا می‌کنند. با ۲۰ سفارش از ۲۰ مشتری متفاوت، روش اول ۲۱ کوئری اجرا می‌کند. با کد زیر، سفارش‌ها و مشتری‌ها با دو کوئری خوانده می‌شوند.

```php
$orders = Order::with('customer')->get();
```

در نسخهٔ محلی [پروژهٔ نمونه](https://github.com/ardavanshamroshan/laravel-quality/tree/main/examples/orders) که مهارت بازبینی را در آن نصب کرده‌اید، مهارت `$laravel-quality-review` را انتخاب کنید و از ایجنت بخواهید کد را بررسی کند.

> برای یک سفارش و بیست سفارش، تعداد کوئری‌ها را پیش‌بینی کن. کدام خط باعث اجرای کوئری اضافه می‌شود؟ چطور مطمئن شویم خروجی تغییر نکرده است؟ فایل‌ها را ویرایش نکن.

حالا مثال را اجرا کنید. برنامه از SQLite در حافظه استفاده می‌کند و شناسهٔ سفارش‌ها و نام مشتری‌ها را در هر دو حالت مقایسه می‌کند. این اعداد فقط تعداد کوئری‌های این مثال را نشان می‌دهند. زمان پاسخ‌گویی سایت به عوامل دیگری هم بستگی دارد.

## انتخاب مهارت

برای بازبینی تغییرات از `review`، بررسی مسائل تکراری از `audit`، ساده‌سازی موضعی از `cleanup` و بازآرایی کد از `refactor` استفاده کنید. برای بهبود خوانایی بدون تغییر رفتار برنامه از `readable` و برای برنامه‌ریزی پوشش آزمون‌ها یا بررسی نتیجهٔ اجرای یک آزمون در محیط جداگانه از `test` استفاده کنید.

با `modern` سازگاری نسخه‌ها را بررسی کنید و با `migrate` رفتار برنامه را هنگام مهاجرت حفظ کنید. برای پیاده‌سازی یک قاعدهٔ دسترسی مشخص از `security` و برای یادگیری با تمرین از `teach` کمک بگیرید.

[فهرست مهارت‌ها](https://github.com/ardavanshamroshan/laravel-quality#skills) · [نمونه درخواست‌ها](https://github.com/ardavanshamroshan/laravel-quality/blob/main/docs/guide.md#prompts)
