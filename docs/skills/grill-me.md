# `/grill-me`

[Skill source](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/grill-me)

A relentless interview to sharpen a plan or design.

**Type:** prompt-driven · writes nothing

## Install this skill

```bash
npx skills@latest add mattpocock/skills --skill=grill-me --skill=grilling
```

Then type `/grill-me` in your coding agent. Depends on [grilling](/skills/grilling).

## Try it step by step {#practice}

### Prepare the input

Start a fresh conversation with a feature idea and no code. Decide who can cancel an order before discussing implementation.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
/grill-me
I want customers to cancel orders. Ask the questions we can answer
now. Recommend an answer for each and wait for me. Do not write
files.
```

### Check the result

You should be asked which states allow cancellation and what happens after payment. Answer that only unpaid orders may be cancelled. The next round should reflect that decision.

**Next check.** Ask for an example of a rejected cancellation. If implementation starts early, return to open decisions and confirm the agreed rule first.

[Installation and troubleshooting](/getting-started#first-skill)

## What it does

`grill-me` takes a **loose idea** and interviews you until you can commit to it. You do not need a worked-out plan to start — the session exists to produce one.

It asks in **rounds**. Each round is the whole **frontier**: every question whose prerequisites you have already settled. So it never asks something that depends on an answer it hasn't heard yet.

It is **stateless**. It writes no files and leaves no workspace behind. The only result is a clearer version of the idea, in your own head.

Under the hood it calls the shared [grilling](/skills/grilling) skill.

## When to reach for it

Invoke with `/grill-me`. The agent will not start it on its own.

| Situation | Use |
| --- | --- |
| Anything, anywhere — idea may not be code | **`/grill-me`** |
| Codebase to align against + keep glossary/ADRs | [`/grill-with-docs`](/skills/grill-with-docs) |
| Too big for one session | wayfinder (upstream set) |

Start it in a **fresh conversation**, not on top of a plan an agent already wrote.

## Usage samples

> `/grill-me` We want usage-based billing with annual commits and mid-cycle plan changes.

> `/grill-me` Should this service own idempotency keys, or should the gateway?

## Expected result

Numbered question rounds with recommended answers. You answer; frontier advances. Session ends when the frontier is empty and you confirm shared understanding. **No files written.**

## Prerequisites

None. No repo required. No CLI.

## It's working if

- Questions arrive in rounds with `➡️` recommended answers
- You are never asked something that depended on an unanswered prior question
- The chat ends with a plan you can actually commit to — without new markdown appearing in the workspace

## Where it fits

Non-code and early shaping. Sibling: [grill-with-docs](/skills/grill-with-docs). Engine: [grilling](/skills/grilling). After commitment, hand off with [handoff](/skills/handoff) or move into tickets via the engineering flow (after [setup](/skills/setup-matt-pocock-skills)).

## Related

- [grilling](/skills/grilling) · [grill-with-docs](/skills/grill-with-docs) · [handoff](/skills/handoff)
