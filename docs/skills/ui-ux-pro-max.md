# `ui-ux-pro-max`

[Skill source](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/ui-ux-pro-max)

UI/UX design intelligence for web, mobile, and desktop — hierarchy, spacing, contrast, systems.

**Source:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

## Install this skill

```bash
npx ui-ux-pro-max-cli init --ai universal --global
# or:
uipro init --ai universal --global
```

Bundled search script needs Python 3.

## Try it step by step {#practice}

### Prepare the input

Bring a dashboard screenshot, its main task and the smallest supported width. The optional local search script requires Python 3.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$ui-ux-pro-max
On this dashboard the primary task is finding overdue invoices.
Compare the desktop view with a 360 px layout. Rank three
improvements by impact. Keep existing colors and behavior.
```

### Check the result

Each suggestion should point to a visible element, explain what it obstructs and propose a change. For example, keep the overdue filter visible when secondary actions collapse.

**Next check.** Check the plan on an empty list and a long invoice number. Reject changes that hide the identifier needed to identify the invoice.

[Installation and troubleshooting](/getting-started#first-skill)

## What it does

Searches design knowledge (UX, typography, color, …) and applies coherent recommendations to interfaces you are building or reviewing. Pairs well with tokens from [skillui](/skills/skillui).

## When to reach for it

New landing pages, dashboard hierarchy fixes, mobile layout, design-system application after extraction.

## Usage samples

> `$ui-ux-pro-max` improve this dashboard’s hierarchy, spacing, contrast, and mobile layout. Keep behavior.

> `$ui-ux-pro-max` design a landing page for a finance app — propose color/type/spacing first, then implement.

```bash
python3 ~/.agents/skills/ui-ux-pro-max/scripts/search.py \
  "internal analytics dashboard" --design-system -p "Ops Console"
```

## Expected result

Coherent visual direction and concrete UI changes. Verify with [playwright-cli](/skills/playwright-cli).

## Related

- [skillui](/skills/skillui) · [unslop](/skills/unslop) · [workflows/ui-pipeline](/workflows/ui-pipeline)
