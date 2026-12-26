# `gsap-frameworks`

[Skill source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-frameworks/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/gsap-frameworks)

Tie GSAP animations to the component lifecycle in Vue, Svelte and other frameworks. Scope selectors and clean up on unmount.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-frameworks --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Choose one Vue component and a root element reference. Include its mount and unmount hooks in the example. For the code example, load GSAP in the application and supply matching elements. Installing the agent skill alone does not add the library. Use Vue script setup and bind `ref="root"` on the wrapper.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$gsap-frameworks
Scope a GSAP heading reveal to this Vue component. Start after mount
and revert it on unmount. Explain what happens when two instances
share .title.
```

### Check the result

Look for a context scoped to the mounted root and cleanup with ctx.revert(). Removing one instance should leave the other heading untouched.

```js
import { ref, onMounted, onUnmounted } from "vue"
import { gsap } from "gsap"

const root = ref(null)
let ctx
onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from(".title", { opacity: 0, duration: 0.4 })
  }, root.value)
})
onUnmounted(() => ctx?.revert())
```

**Next check.** Remount the component. A doubled animation suggests leftover work from the first mount. Check where the context is saved and reverted.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `gsap-frameworks` Animate the heading in this Vue component and clean up when the route changes.
