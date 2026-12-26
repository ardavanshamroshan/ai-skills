# `design`

[Skill source](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/design/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/design)

Translate brand choices into a visual direction for a product interface.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill design --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

List the page goal, languages and existing assets. Start with a text-only proposal to settle the visual hierarchy.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$design
Propose a bilingual course card with a title, level, duration and
one action. Use our existing logo and colors. Describe the reading
order in English and Persian. Do not generate assets.
```

### Check the result

The course title comes first in both languages. The action stays identifiable when a title wraps. A logo should retain its original orientation.

**Next check.** Test the plan with a long title and a missing duration. Ask which space collapses and what remains aligned.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `design` Propose a type scale and color palette for a bilingual course directory.
