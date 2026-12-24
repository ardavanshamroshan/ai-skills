# Farsi RTL Responses

Keep Persian prose right-to-left and commands left-to-right in mixed-language replies.

## Before

برای اجرای تست از `php artisan test --filter=Checkout` استفاده کنید و نتیجه را بررسی کنید.

## After

<div dir="rtl" lang="fa">برای اجرای آزمون خرید، دستور زیر را اجرا کنید.</div>

```bash
php artisan test --filter=Checkout
```

<div dir="rtl" lang="fa">سپس نتیجهٔ آزمون را بررسی کنید.</div>

## Choose an installation

- For a personal Cursor skill, copy [SKILL.md](SKILL.md) and [LICENSE](LICENSE) to `~/.cursor/skills/farsi-rtl-responses/`.
- For a project rule, copy [farsi-rtl-responses.mdc](farsi-rtl-responses.mdc) into the project’s `.cursor/rules/` directory.

Choose one approach. Review existing files before replacing a rule.

Created by [Ardavan Shamroshan](https://github.com/ardavanshamroshan) · [MIT license](LICENSE)
