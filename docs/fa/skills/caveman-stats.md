# `caveman-stats`

[فایل مهارت](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-stats/SKILL.md) · [English](/skills/caveman-stats)

مصرف ثبت‌شدهٔ توکن‌ها را در نشست Claude Code ببینید. تفکیک مصرف بر اساس حالت به داده‌های ثبت‌شده در همان نشست بستگی دارد.

## نصب

پس از نصب Git و Node.js، دستور زیر را در پوشهٔ اصلی پروژه اجرا کنید. این دستور برای Claude Code است.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-stats --agent claude-code
```

## نمونهٔ درخواست

> `caveman-stats` تعداد توکن‌های خروجی و توکن‌های خوانده‌شده از حافظهٔ نهان را برای این نشست نشان بده و بگو کدام داده‌ها در دسترس نیستند.
