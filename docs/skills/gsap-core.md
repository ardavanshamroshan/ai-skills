# `gsap-core`

[Skill source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-core/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/gsap-core)

Choose a GSAP tween, easing curve and duration. Use `gsap.matchMedia()` to respect reduced motion preferences.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-core --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Start with three cards that remain visible without JavaScript. The skill explains GSAP. Running the animation also requires GSAP in the application. For the code example, load GSAP in the application and supply matching elements. Installing the agent skill alone does not add the library.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$gsap-core
Draft a GSAP reveal for three .card elements. Use 0.4 seconds per
card, 0.1 seconds between starts and no motion when reduced motion
is requested. Explain the timing.
```

### Check the result

Starts should be at 0, 0.1 and 0.2 seconds. With no delay or repeats the last card finishes at 0.6 seconds. Reduced motion should show the final state immediately.

```js
const media = gsap.matchMedia()
media.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from(".card", { opacity: 0, duration: 0.4, stagger: 0.1 })
})
// Call media.revert() when the component unmounts.
```

**Next check.** If cards stay hidden when animation is skipped, move the initial hidden state into the motion-enabled branch.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `gsap-core` Fade in the cards one at a time. Show them immediately when reduced motion is enabled.
