# `caveman-compress`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-compress/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-compress)

Shorten project notes while preserving instructions. The configured model provider receives the text, so remove private details first.

## Install

The full workflow needs the upstream scripts and a configured provider. Keep a separate backup. The chat exercise below needs no file access.

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-compress --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Use a disposable copy of public notes and keep an independent backup. The full compression workflow can send text to a model provider and overwrite the source. Start with a chat preview.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$caveman-compress
In chat only, shorten “Run npm test before release. If it fails, do
not publish. Save the log.” Keep ordering and conditions. Do not use
scripts or write files.
```

### Check the result

Read the result as a checklist. It must still prohibit publishing after failure and retain the exact test command and log requirement.

**Next check.** Try describing the failure path from the short version alone. If it is ambiguous, restore the full condition and keep the original copy.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `caveman-compress` Condense this public checklist. Keep the commands in order and show me the result before saving.
