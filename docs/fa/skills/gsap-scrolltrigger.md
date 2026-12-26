# `gsap-scrolltrigger`

[فایل مهارت](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-scrolltrigger/SKILL.md) · [English](/skills/gsap-scrolltrigger)

پیشرفت پویانمایی را با پیمایش صفحه هماهنگ کنید و زمان ثابت ماندن یک بخش را تعیین کنید.

## نصب

پس از نصب Git و Node.js، دستور زیر را در پوشهٔ اصلی پروژه اجرا کنید. برای نصب در کدکس، به‌جای `cursor` بنویسید `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-scrolltrigger --agent cursor
```

## تمرین گام‌به‌گام {#practice}

### آماده‌سازی ورودی

بخشی شامل تصویر ثابت و متن انتخاب کنید. ابتدا و انتهای پیمایش و ترتیب خواندن در موبایل را مشخص کنید. برای اجرای نمونه، کتابخانهٔ GSAP را در برنامه بارگذاری و عناصر متناظر را آماده کنید. نصب مهارت به‌تنهایی کتابخانه را به پروژه اضافه نمی‌کند. افزونهٔ ScrollTrigger را همراه GSAP بارگذاری کنید. عنصری با کلاس `illustration` داخل بخش `chapter` بگذارید و دست‌کم ۶۰۰ پیکسل برای پیمایش در نظر بگیرید.

### درخواست در گفت‌وگو

در پروژه گفت‌وگوی تازه‌ای باز کنید. مهارت را با نام آن انتخاب کنید و درخواست زیر را بفرستید. اگر در ویرایشگر مهارت را انتخاب کرده‌اید، خط اول را حذف کنید.

```text
$gsap-scrolltrigger
در دسکتاپ پیشرفت حرکت را با ScrollTrigger و scrub فعال به ۶۰۰
پیکسل پیمایش وصل کن. فقط تصویر ثابت بماند. زیر عرض ۷۶۸ پیکسل
ثابت‌سازی را بردار و کاهش حرکت را رعایت کن.
```

### بررسی نتیجه

برای حرکت خطی و اتصال مستقیم به پیمایش، ۳۰۰ پیکسل پس از شروع معادل نصف پیشرفت است. در موبایل، متن و تصویر باید در جریان عادی صفحه باشند.

```js
gsap.registerPlugin(ScrollTrigger)
const media = gsap.matchMedia()
media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
  gsap.to(".illustration", {
    opacity: 0.4, ease: "none",
    scrollTrigger: {
      trigger: ".chapter", start: "top top", end: "+=600",
      pin: ".illustration", scrub: true
    }
  })
})
```

**بررسی بعدی** تغییر عرض را در هر دو جهت بررسی کنید. اگر فضای خالی ماند، پیش از تغییر حاشیه‌ها پاک‌سازی محرک و فضای نگهدارندهٔ تصویر را بررسی کنید.

[نصب و رفع اشکال](/fa/getting-started#first-skill)

## نمونهٔ درخواست

> `gsap-scrolltrigger` در نمایشگر بزرگ، هنگام پیمایش بند بعدی تصویر را ثابت نگه دار. در موبایل، تصویر همراه متن حرکت کند.
