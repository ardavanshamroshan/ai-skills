# `gsap-utils`

[Skill source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-utils/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/gsap-utils)

Use `gsap.utils` to constrain values, map ranges and interpolate between endpoints.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-utils --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Map slider values from 0–100 into opacity values from 0.3–1. Include inputs outside the advertised range. For the code example, load GSAP in the application and supply matching elements. Installing the agent skill alone does not add the library.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$gsap-utils
Use gsap.utils.clamp and mapRange to map the slider to opacity.
Calculate the results for -10, 0, 50, 100 and 110. Show one reusable
function.
```

### Check the result

Clamp the input before mapping it. The five results should be 0.3, 0.3, 0.65, 1 and 1, allowing for floating-point rounding.

```js
const opacity = value => gsap.utils.mapRange(
  0, 100, 0.3, 1, gsap.utils.clamp(0, 100, value)
)
console.log([-10, 0, 50, 100, 110].map(opacity))
```

**Next check.** If 110 gives more than 1, check whether you clamped the input to 0–100 or accidentally clamped the mapped value to that same range.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `gsap-utils` Map a slider from 0–100 to an opacity of 0.3–1 and clamp out-of-range values.
