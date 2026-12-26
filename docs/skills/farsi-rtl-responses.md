# Farsi RTL Responses

[Skill source](https://github.com/ardavanshamroshan/ai-skills/blob/main/farsi-rtl-responses/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/farsi-rtl-responses)

I use this skill when I want a Persian explanation that I can follow in a terminal. Ask for the reasoning in Persian and each command on its own line. Copy a path from the reply and compare it character by character with the original. For a website or a document, use the separate layout guide below.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add ardavanshamroshan/ai-skills --skill farsi-rtl-responses --agent cursor
```

## Example request

> `farsi-rtl-responses` Explain the build steps in Persian. Put each terminal command in a separate code block and preserve the paths exactly.

For page layout checks, see [Persian Content & RTL UI](/skills/persian-rtl-ui).
