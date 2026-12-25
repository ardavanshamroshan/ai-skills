# `caveman-review`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-review/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-review)

Turn review feedback into one line per finding with the location, problem and suggested fix.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-review --agent cursor
```

## Example request

> `caveman-review` Review this diff for empty-list handling. Give the file and line for each issue.
