# `gsap-react`

[Skill source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-react/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/gsap-react)

Use `useGSAP` and refs to scope animations to a React component and clean up when it unmounts.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-react --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Use a component rendered twice. Each copy contains elements named .item. A runnable example needs React, GSAP and the @gsap/react integration. For the code example, load GSAP in the application and supply matching elements. Installing the agent skill alone does not add the library.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$gsap-react
Use a ref and useGSAP to animate .item only inside the selected card
list. Explain cleanup on unmount and how a delayed click handler
joins the context.
```

### Check the result

A root ref should restrict selectors to one list. Work created later in an event can use contextSafe. Removing the list should revert its own animations.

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

**Next check.** Check that external listeners are removed as well. If a second mount doubles the effect, trace registration and cleanup together.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `gsap-react` Two copies of this component share a class. Animate only the cards inside the active copy.
