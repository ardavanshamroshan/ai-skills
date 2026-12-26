# `caveman-review`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-review/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-review)

Turn review feedback into one line per finding with the location, problem and suggested fix.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-review --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Use a two-line change where a condition became stricter. Give the requirement and a location so a finding can be precise.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$caveman-review
Review checkout.py line 12. The minimum valid quantity is 1. The
condition changed from qty >= 1 to qty > 1. Give one line with
location, impact and fix.
```

### Check the result

A useful finding explains that a quantity of one now fails and restores the inclusive comparison. A style preference would miss the behavior.

**Next check.** Work through 0, 1 and 2. Only the middle case distinguishes the two conditions. Keep that case in the regression test.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `caveman-review` Review this diff for empty-list handling. Give the file and line for each issue.
