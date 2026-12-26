# `deslop`

[Skill source](https://github.com/cursor/plugins/blob/main/cursor-team-kit/skills/deslop/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/deslop)

Remove AI-generated code slop and clean up code style without changing behavior.

**Source:** [cursor/plugins](https://github.com/cursor/plugins) · explicit invoke

## Install this skill

```bash
npx skills add https://github.com/cursor/plugins --skill deslop -g -y
```

Invoke with `$deslop` or “remove AI slop”.

## Try it step by step {#practice}

### Prepare the input

Use a practice diff containing a redundant comment and a useful explanation of rounding. Keep a copy of the original diff.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$deslop
Review only the changed lines against main. Suggest removing
comments that repeat the code. Keep the explanation for rounding tax
per item. Show the patch before applying it.
```

### Check the result

The proposal should remove the redundant narration while retaining the rounding rule, error handling and public signatures.

**Next check.** If the diff includes unrelated files, narrow the request to one file. Compare the same numerical example before and after the edit.

[Installation and troubleshooting](/getting-started#first-skill)

## What it does

Targets the tells of AI-written code: redundant comments, over-abstraction, filler names, ceremonial wrappers, noise that tooling already covers. Keeps behavior intact.

## When to reach for it

After a generative coding pass, before or after [code-review](/skills/code-review), when a hot path looks “AI-shaped”.

## Usage samples

> `$deslop` clean `src/features/billing` — remove redundant comments and over-abstraction; do not change behavior.

## Expected result

Leaner code, same tests green, fewer decorative layers.

## Related

- [unslop](/skills/unslop) (prose) · [workflows/review](/workflows/review)
