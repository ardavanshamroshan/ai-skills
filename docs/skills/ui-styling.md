# `ui-styling`

[Skill source](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-styling/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/ui-styling)

Style accessible interface components with shadcn/ui and Tailwind CSS.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-styling --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Attach a small form and identify the component library and CSS framework. State which behavior must remain unchanged.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$ui-styling
Review the email field in this Tailwind form. Keep validation
unchanged. Propose a visible keyboard focus style and associate the
existing error message with the input. Show the markup.
```

### Check the result

The input should have a label, a visible focus treatment and a reference to the matching error element when invalid. Check that the referenced ID exists once.

**Next check.** Try two copies of the form. If both point at one error, assign distinct IDs and check the association again.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `ui-styling` Style this sign-up form so keyboard focus is visible and errors have text labels.
