# `grilling`

[Skill source](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/grilling)

Shared interview engine behind `/grill-me` and `/grill-with-docs`.

**Type:** dependency skill

## Install this skill

```bash
npx skills@latest add mattpocock/skills --skill=grilling
```

Include the dependency explicitly when installing either wrapper. Prefer invoking those wrappers unless you want the raw engine.

## Try it step by step {#practice}

### Prepare the input

Use this interview method when the answer to one question determines which question to ask next. The grill-me wrapper is the easiest entry point.

### Send this in chat

Send the following in chat.

```text
Use the grilling interview method.
Plan a daily report. We have not chosen the audience or delivery
channel. Ask only independent questions first. Wait for my answers
before asking channel-specific questions.
```

### Check the result

Choose an internal dashboard. The next round can cover refresh timing and access. Questions about email subject lines should drop out.

**Next check.** If a question assumes an unanswered choice, ask which prerequisite it needs. Finish by confirming the decisions and unresolved assumptions.

[Installation and troubleshooting](/getting-started#first-skill)

## What it does

Maps a plan as a **design tree**. Works in **rounds**. The **frontier** is every decision whose prerequisites are settled. Each round asks the whole frontier: numbered questions with a recommended answer. Wait for answers before the next round.

Facts are the agent's job (sub-agents may look them up). Decisions stay with you.

Session ends when the frontier is empty and you confirm shared understanding. Do not implement until then.

## When to reach for it

Trigger phrases like “grill me”, or when a wrapper skill calls it. Prefer `/grill-me` / `/grill-with-docs` for the documented entry points.

## Expected result

Structured Q rounds. Clearer decisions. No files from grilling itself (docs writes come from domain-modeling via grill-with-docs).

## Related

- [grill-me](/skills/grill-me) · [grill-with-docs](/skills/grill-with-docs)
