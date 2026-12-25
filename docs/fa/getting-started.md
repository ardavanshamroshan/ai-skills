# شروع کار

این سایت **مهارت‌های ایجنت AI** را مستند می‌کند: کاربرد، نصب، نمونه پرامپت، و نتیجهٔ مورد انتظار.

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
