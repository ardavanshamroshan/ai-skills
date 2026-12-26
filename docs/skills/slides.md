# `slides`

[Skill source](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/slides/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/slides)

Build responsive HTML presentations with charts and consistent typography.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill slides --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Prepare the numbers and the conclusion separately. Keep the units and the source of the measurements with the data.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$slides
Outline three HTML slides. One order needs 2 queries either way.
Twenty orders need 21 lazy reads or 2 eager reads. Show the
comparison and its limits. Use query counts as the unit.
```

### Check the result

Slide one establishes the one-order baseline. Slide two compares 21 and 2. Slide three explains why query counts alone do not measure elapsed time.

**Next check.** Compare every chart label with the supplied values. If a percentage appears, ask for the denominator or replace it with the original counts.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `slides` Turn these quarterly figures into three slides. Label each axis and include the units.
