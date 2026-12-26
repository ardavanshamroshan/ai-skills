# `gsap-scrolltrigger`

[Skill source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-scrolltrigger/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/gsap-scrolltrigger)

Connect animation progress to scrolling and choose when a section should stay pinned.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-scrolltrigger --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Choose a section with a static illustration and text. Define where scrolling begins and ends. Include the mobile reading order. For the code example, load GSAP in the application and supply matching elements. Installing the agent skill alone does not add the library. Load ScrollTrigger alongside GSAP. Put an element with class `illustration` inside the `chapter` section and leave at least 600 pixels of scroll room.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$gsap-scrolltrigger
Use ScrollTrigger to tie progress to 600 px of scrolling on desktop
with scrub true. Pin only the illustration. Disable pinning below
768 px and respect reduced motion.
```

### Check the result

With a linear tween and direct scrubbing, 300 px after the start represents half the progress. On mobile the text and illustration should follow normal flow.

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

**Next check.** Check both directions across the breakpoint. If blank space remains, inspect trigger cleanup and the pin spacer before changing margins.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `gsap-scrolltrigger` Pin the illustration while the next paragraph scrolls past it on desktop. Keep the mobile layout in normal flow.
