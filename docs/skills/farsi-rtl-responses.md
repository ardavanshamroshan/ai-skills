# Farsi RTL Responses

[Skill source](https://github.com/ardavanshamroshan/ai-skills/blob/main/farsi-rtl-responses/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/farsi-rtl-responses)

I use this skill when I want a Persian explanation that I can follow in a terminal. Ask for the reasoning in Persian and each command on its own line. Copy a path from the reply and compare it character by character with the original. For a website or a document, use the separate layout guide below.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add ardavanshamroshan/ai-skills --skill farsi-rtl-responses --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Use the synthetic path below. Ask for a reply in chat, keeping the terminal command separate from its explanation.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$farsi-rtl-responses
Explain in Persian what git diff -- docs/fa/index.md shows. Put the exact command in its own code block. Do not run it.
```

### Check the result

The answer explains unstaged changes to the named file. Copy the command into a plain-text editor. Both hyphens, all slashes and the path should survive unchanged.

**Next check.** If a Persian period gets copied with the command, ask for a fenced code block with the punctuation outside it. Use the UI skill for page markup.

```bash
git diff -- docs/fa/index.md
```

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `farsi-rtl-responses` Explain the build steps in Persian. Put each terminal command in a separate code block and preserve the paths exactly.

For page layout checks, see [Persian Content & RTL UI](/skills/persian-rtl-ui).
