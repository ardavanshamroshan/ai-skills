# `gsap-react`

[فایل مهارت](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-react/SKILL.md) · [English](/skills/gsap-react)

با هوک `useGSAP` و ارجاع‌های React، پویانمایی را به یک مؤلفه محدود کنید و هنگام حذف مؤلفه آن را پاک‌سازی کنید.

## نصب

پس از نصب Git و Node.js، دستور زیر را در پوشهٔ اصلی پروژه اجرا کنید. برای نصب در کدکس، به‌جای `cursor` بنویسید `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-react --agent cursor
```

## تمرین گام‌به‌گام {#practice}

### آماده‌سازی ورودی

از مؤلفه‌ای با دو نمونه استفاده کنید. در هر نمونه عناصر .item وجود دارند. برای اجرای مثال به React، کتابخانهٔ GSAP و بستهٔ @gsap/react نیاز دارید. برای اجرای نمونه، کتابخانهٔ GSAP را در برنامه بارگذاری و عناصر متناظر را آماده کنید. نصب مهارت به‌تنهایی کتابخانه را به پروژه اضافه نمی‌کند.

### درخواست در گفت‌وگو

در پروژه گفت‌وگوی تازه‌ای باز کنید. مهارت را با نام آن انتخاب کنید و درخواست زیر را بفرستید. اگر در ویرایشگر مهارت را انتخاب کرده‌اید، خط اول را حذف کنید.

```text
$gsap-react
با ref و useGSAP فقط عناصر .item در فهرست انتخاب‌شده را متحرک
کن. پاک‌سازی هنگام حذف و ارتباط تابع کلیک دیرهنگام با زمینه را
توضیح بده.
```

### بررسی نتیجه

ارجاع ریشه باید گزینشگرها را به یک فهرست محدود کند. برای حرکت ساخته‌شده در رویداد بعدی می‌توان از contextSafe استفاده کرد. حذف فهرست باید حرکت‌های خودش را برگرداند.

```jsx
import { useRef } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
gsap.registerPlugin(useGSAP)

export function CardList({ children }) {
  const root = useRef(null)
  const { contextSafe } = useGSAP(() => {
    gsap.from(".item", { opacity: 0, stagger: 0.1 })
  }, { scope: root })
  const pulse = contextSafe(() => gsap.to(".item", {
    scale: 1.05, repeat: 1, yoyo: true, duration: 0.2
  }))
  return <section ref={root} onClick={pulse}>{children}</section>
}
```

**بررسی بعدی** حذف شنونده‌های بیرونی را هم بررسی کنید. اگر نصب دوباره اثر را دو برابر کرد، ثبت و حذف شنونده را با هم دنبال کنید.

[نصب و رفع اشکال](/fa/getting-started#first-skill)

## نمونهٔ درخواست

> `gsap-react` دو نمونه از این مؤلفه کلاس یکسانی دارند. فقط کارت‌های داخل نمونهٔ فعال را متحرک کن.
