# شروع کار

این راهنما را زمانی شروع کردم که تعداد مهارت‌های نصب‌شده آن‌قدر زیاد شده بود که یادم می‌رفت برای هر کار کدام را صدا بزنم. حالا پیش از انتخاب مهارت، کار را مشخص می‌کنم و از خودم می‌پرسم با چه شواهدی می‌توانم نتیجه را بررسی کنم.

برای بررسی منطق تکراری یک ماژول از [Laravel Quality](/fa/skills/laravel-quality)، برای بررسی کندی درخواست‌ها از [FastAPI Quality](/fa/skills/fastapi-quality) و برای ویرایش درس‌های دوزبانه از [راهنمای محتوای فارسی](/fa/skills/persian-rtl-ui) شروع کنید. اگر دربارهٔ سطح استدلال لازم تردید دارید، از [Model Routing](/fa/skills/model-routing) کمک بگیرید.

## Skill در برابر CLI و Rule

| نوع | یعنی چه | مثال |
| --- | --- | --- |
| **Skill** | دستورالعمل Markdown برای ایجنت | `grill-me` |
| **CLI** | ابزار اجرایی جدا | `ctx7`, `playwright-cli` |
| **Rule** | راهنمای همیشه روشن | `context7.mdc` |
| **Plugin skill** | داخل کش پلاگین Cursor | Postman `api-engineer` |

نصب skill لزوماً CLI را نصب نمی‌کند.

## نصب یک مهارت

پس از نصب Git و Node.js، در پوشهٔ اصلی پروژه دستور زیر را اجرا کنید تا مهارت [find-skills](/fa/skills/find-skills) به کرسر اضافه شود. برای نصب در کدکس، به‌جای `cursor` بنویسید `codex`. پیش از تأیید، منبع مهارت را بررسی کنید.

```bash
npx skills add vercel-labs/skills --skill find-skills --agent cursor
```

پس از نصب، گفت‌وگوی تازه‌ای باز کنید تا مهارت در دسترس باشد.

جزئیات بیشتر و جدول ابزارها: نسخهٔ [English](/getting-started).
