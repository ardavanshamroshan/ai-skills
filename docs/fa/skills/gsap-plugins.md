# `gsap-plugins`

[فایل مهارت](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-plugins/SKILL.md) · [English](/skills/gsap-plugins)

برای جلوهٔ مورد نظر، افزونهٔ مناسب GSAP را انتخاب و ثبت کنید.

## نصب

پس از نصب Git و Node.js، دستور زیر را در پوشهٔ اصلی پروژه اجرا کنید. برای نصب در کدکس، به‌جای `cursor` بنویسید `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-plugins --agent cursor
```

## تمرین گام‌به‌گام {#practice}

### آماده‌سازی ورودی

برنامه‌ای با GSAP و بخشی زیر سربرگ ثابت ۶۴ پیکسلی انتخاب کنید. عنصر دارای پیمایش را مشخص کنید. برای اجرای نمونه، کتابخانهٔ GSAP را در برنامه بارگذاری و عناصر متناظر را آماده کنید. نصب مهارت به‌تنهایی کتابخانه را به پروژه اضافه نمی‌کند.

### درخواست در گفت‌وگو

در پروژه گفت‌وگوی تازه‌ای باز کنید. مهارت را با نام آن انتخاب کنید و درخواست زیر را بفرستید. اگر در ویرایشگر مهارت را انتخاب کرده‌اید، خط اول را حذف کنید.

```text
$gsap-plugins
وارد کردن، ثبت و استفاده از ScrollToPlugin را برای رسیدن به
#orders زیر سربرگ ثابت ۶۴ پیکسلی نشان بده. فرض کن پنجره پیمایش
می‌شود. پیوند عادی هم کار کند.
```

### بررسی نتیجه

افزونه باید پیش از حرکت ثبت شود و offsetY ارتفاع سربرگ را لحاظ کند. اگر فضای پیمایش کافی است، عنوان باید زیر سربرگ قرار بگیرد.

```js
import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
gsap.registerPlugin(ScrollToPlugin)
gsap.to(window, { duration: 0.6, scrollTo: { y: "#orders", offsetY: 64 } })
```

**بررسی بعدی** اگر پیمایش داخل پنل انجام می‌شود، هدف را همان پنل قرار دهید. ارتفاع سربرگ را در عرض کم دوباره بسنجید.

[نصب و رفع اشکال](/fa/getting-started#first-skill)

## نمونهٔ درخواست

> `gsap-plugins` نحوهٔ ثبت ScrollToPlugin و پیمایش تا بخش مورد نظر زیر سربرگ ثابت را نشان بده.
