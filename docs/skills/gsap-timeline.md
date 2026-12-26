# `gsap-timeline`

[Skill source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-timeline/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/gsap-timeline)

Sequence and overlap GSAP tweens using timeline labels and relative start times.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-timeline --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Give the image a one-second fade. The caption should start 0.2 seconds before that fade ends and take 0.5 seconds. For the code example, load GSAP in the application and supply matching elements. Installing the agent skill alone does not add the library.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$gsap-timeline
Write a two-tween GSAP timeline with a 1 s image fade and a 0.5 s
caption fade overlapping by 0.2 s. Use a relative position.
Calculate the start and end times.
```

### Check the result

With the image first, the position parameter `"-=0.2"` starts the caption at 0.8 seconds. The whole sequence ends at 1.3 seconds.

```js
const story = gsap.timeline()
story.from(".image", { opacity: 0, duration: 1 })
     .from(".caption", { opacity: 0, duration: 0.5 }, "-=0.2")
```

**Next check.** Change the image duration to 2 seconds. The caption should move to 1.8 seconds. A hard-coded start of 0.8 would break the intended overlap.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `gsap-timeline` Start the caption 0.2 seconds before the image finishes fading in.
