# `caveman-commit`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-commit/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-commit)

Draft a short message in Conventional Commits format from a diff.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-commit --agent cursor
```

## Example request

> `caveman-commit` Write one commit subject for the staged changes. Explain why the retry limit changed.
