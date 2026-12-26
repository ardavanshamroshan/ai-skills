# `design-system`

[Skill source](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/design-system/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/design-system)

Define reusable design tokens and document how components use them in each state.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill design-system --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Choose a repeated component and inventory the values already in use. Start with two buttons that use the same blue.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$design-system
Map #2453C4 to a base color, a primary action role and the button
background. Include hover and disabled states. Show a token table
before editing CSS.
```

### Check the result

Follow the button background back through the action role to the base color. A change to the primary role should leave independently styled links alone.

**Next check.** Ask for one dark-theme override. A raw hex repeated across every button state signals that the aliases still need work.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `design-system` Define color and spacing tokens for a button. Show the default, focused and disabled states.
