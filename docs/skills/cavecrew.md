# `cavecrew`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/cavecrew/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/cavecrew)

Decide which parts of a task suit a separate investigator, builder or reviewer. Delegation requires support for those agents in your environment.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill cavecrew --agent cursor
```

## Example request

> `cavecrew` Which parts of tracing and fixing a missing translation could I delegate? Give me a plan only.
