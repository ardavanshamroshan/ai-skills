# `caveman-commit`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-commit/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-commit)

Draft a short message in Conventional Commits format from a diff.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-commit --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Use a staged change or a synthetic diff. Separate the reason for the change from incidental formatting.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$caveman-commit
Draft one Conventional Commits subject. The checkout now returns the
existing order when the same purchase is retried. Do not commit.
```

### Check the result

A possible subject is `fix(checkout): reuse order on retry`. It names the changed behavior and makes no unsupported performance claim.

**Next check.** Compare the subject with the staged diff. If it mentions delivery but only checkout changed, narrow the scope before committing.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `caveman-commit` Write one commit subject for the staged changes. Explain why the retry limit changed.
