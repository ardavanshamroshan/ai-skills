# `find-skills`

[Skill source](https://github.com/vercel-labs/skills/blob/main/skills/find-skills/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/find-skills)

Search for skills by task and inspect the source before choosing one.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add vercel-labs/skills --skill find-skills --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

Pick one goal, such as sequencing two GSAP animations. Search before giving the agent permission to install anything.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$find-skills
Find a skill that overlaps two GSAP tweens. Show its exact name,
repository and a read-only way to inspect the available skills. Do
not install anything.
```

### Check the result

One matching candidate is gsap-timeline in greensock/gsap-skills. Check the listing with npx skills add greensock/gsap-skills --list before deciding.

**Next check.** If you only find generic animation tools, search for the specific library and operation together. Open the linked SKILL.md and check what it covers.

```bash
npx skills add greensock/gsap-skills --list
```

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `find-skills` Find skills for reviewing React animations. List their repositories without installing anything.
