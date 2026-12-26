# `caveman`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman)

Get a concise answer that retains exact commands, identifiers and technical details.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill caveman --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Start with a short failure report that contains a command, an exit code and an unresolved cause. Use a fresh chat so you can test switching back.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$caveman
Summarize in two lines. npm run build exited with code 1. The log
says missing file docs/index.md. The reason the file is absent is
unknown.
```

### Check the result

Both lines together should preserve the command, code and exact path. The response should leave the cause open.

**Next check.** Send “normal mode” and ask for a full explanation. If a detail disappeared, request it explicitly before using the summary.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `caveman` Summarize this build failure in two lines. Keep the error code and the failing command.
