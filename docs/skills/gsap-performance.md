# `gsap-performance`

[Skill source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-performance/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/gsap-performance)

Find animation work that repeatedly forces the browser to calculate layout.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-performance --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Bring a loop that reads element widths and writes positions. Identify which dimensions must remain accurate after resizing. For the code example, load GSAP in the application and supply matching elements. Installing the agent skill alone does not add the library.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$gsap-performance
A loop reads offsetWidth and immediately writes left for each card.
Propose a read phase and a write phase. When could GSAP x replace
left? Make no speed claims without a trace.
```

### Check the result

Measurements should precede writes. A transform may suit visual movement but can change the result if surrounding layout depends on geometry.

```js
// Example: shift each card by half its own width.
const cards = gsap.utils.toArray(".card")
const widths = cards.map(card => card.offsetWidth)
cards.forEach((card, i) => gsap.set(card, { x: widths[i] / 2 }))
```

**Next check.** Compare positions before and after a resize. If offsets drift, recompute measurements on resize and account for existing transforms.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `gsap-performance` Check this tween for repeated layout reads. Could a transform replace the changes to left?
