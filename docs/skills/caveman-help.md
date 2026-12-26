# `caveman-help`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-help/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-help)

Look up Caveman modes and commands without changing the current mode.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-help --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Start with ordinary replies. Look up commands before changing any mode.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$caveman-help
Show the quick reference. Which command shortens replies, which
drafts a commit subject and how do I return to normal? Do not change
modes.
```

### Check the result

Look for the distinction between the persistent caveman mode and a one-off caveman-commit request. Help should leave the session mode alone.

**Next check.** Compare listed commands with your installed skills. A command in the upstream help may require a separate installation.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `caveman-help` Show me how to turn on short replies and return to normal replies.
