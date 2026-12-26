# `gsap-plugins`

[Skill source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-plugins/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/gsap-plugins)

Choose and register a GSAP plugin for a specific effect.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add greensock/gsap-skills --skill gsap-plugins --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Use an app with GSAP and a section below a fixed 64-pixel header. Identify the actual scroll container. For the code example, load GSAP in the application and supply matching elements. Installing the agent skill alone does not add the library.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$gsap-plugins
Show the import, registration and use of ScrollToPlugin for #orders
below a 64 px fixed header. Assume the window scrolls. Leave
ordinary anchor links usable.
```

### Check the result

The plugin should be registered before the tween and offsetY should account for the header. Check that the heading lands below it when there is enough scroll range.

```js
import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
gsap.registerPlugin(ScrollToPlugin)
gsap.to(window, { duration: 0.6, scrollTo: { y: "#orders", offsetY: 64 } })
```

**Next check.** If a nested panel owns scrolling, change the target to that panel. Check the header height again at narrow widths.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `gsap-plugins` Show how to register ScrollToPlugin and scroll to a section below a fixed header.
