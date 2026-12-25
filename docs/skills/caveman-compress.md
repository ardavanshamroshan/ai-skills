# `caveman-compress`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-compress/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-compress)

Shorten project notes while preserving instructions. The configured model provider receives the text, so remove private details first.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-compress --agent cursor
```

## Example request

> `caveman-compress` Condense this public checklist. Keep the commands in order and show me the result before saving.
