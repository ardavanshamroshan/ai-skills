# `unslop`

[Skill source](https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/unslop)

Cut AI tells from any writing — docs, UI copy, PR descriptions — while keeping facts.

**Source:** [cursor/plugins](https://github.com/cursor/plugins) · explicit invoke

## Install this skill

```bash
npx skills add https://github.com/cursor/plugins --skill unslop -g -y
```

Invoke with `$unslop`.

## Try it step by step {#practice}

### Prepare the input

Select a sentence with a measurable claim, a qualifier and a command that must survive editing.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$unslop
Tighten this release note without adding claims. “We are thrilled to
announce that in our 20-order SQLite example the query count went
from 21 to 2. Run php compare.php to check.”
```

### Check the result

A faithful edit says that the 20-order SQLite example used 2 queries instead of 21 and retains php compare.php. It makes no claim about production latency.

**Next check.** Read the two versions side by side. Restore any removed qualification before using the shorter version.

[Installation and troubleshooting](/getting-started#first-skill)

## What it does

Rewrites prose to remove AI cadence and filler. Does **not** verify facts. You must keep commands, links, versions, and claims intact in the prompt when they matter.

## When to reach for it

README polish, release notes, empty states, PR bodies — after content exists, before publish.

## Usage samples

> `$unslop` rewrite the introduction of `README.md`. Keep every command, link, version number, and factual claim intact.

> `$unslop` tighten the previous answer without removing technical details.

## Expected result

Shorter, plainer prose. Review for dropped facts.

## Related

- [deslop](/skills/deslop) · [workflows/ui-pipeline](/workflows/ui-pipeline)
