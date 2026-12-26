# `cavecrew`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/cavecrew/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/cavecrew)

Decide which parts of a task suit a separate investigator, builder or reviewer. Delegation requires support for those agents in your environment.

## Install

With Git and Node.js installed, run this command from the project root. For Codex, replace `cursor` with `codex`.

```bash
npx skills add JuliusBrussee/caveman --skill cavecrew --agent cursor
```

## Try it step by step {#practice}

### Prepare the input

List the agent presets actually available in your host. The skill describes how to choose a role. A preset may need separate setup.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$cavecrew
For a missing translation, separate locating the key, changing one
translation file and reviewing the diff. Recommend a role for each
step. Plan only. Do not delegate or edit.
```

### Check the result

The investigator locates references, the builder handles a focused change and the reviewer inspects the diff. No task should have started.

**Next check.** If a role is missing, keep the step in the main conversation. For changes spanning multiple modules, revisit scope before assigning work.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `cavecrew` Which parts of tracing and fixing a missing translation could I delegate? Give me a plan only.
