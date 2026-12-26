# `skillui`

[Skill source](https://github.com/Roentek/Claude_Code_Boilerplate_Framework/blob/main/.claude/skills/skillui/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/skillui)

Extract a complete design system from a website, local app, or public GitHub repo.

**Source:** skillui CLI · generates `DESIGN.md` + tokens

## Install this skill

```bash
npx skills add https://github.com/Roentek/Claude_Code_Boilerplate_Framework --skill skillui -g -y
```

CLI usually via `npx skillui` (global install optional).

## Try it step by step {#practice}

### Prepare the input

Use a local project you own. Start with a small stylesheet containing a named brand color and two spacing values. Work in a separate output folder.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$skillui
Inspect the local stylesheet only. Extract the brand color, heading
size and spacing into a draft DESIGN.md. Cite the source selectors.
Mark inferred roles. Do not start a browser or modify the app.
```

### Check the result

Compare one extracted color and one spacing value with their declarations. If the heading inherits its size, the source should identify the parent rule or mark it unknown.

**Next check.** A source-only pass cannot establish the computed style at every width. Keep unverified values separate and check overrides before reusing a token.

[Installation and troubleshooting](/getting-started#first-skill)

## What it does

Captures colors, typography, spacing, and related tokens into `DESIGN.md` and JSON token files so another skill or human can reuse the system.

## When to reach for it

Starting from a reference brand or existing product UI before restyling. First step of the [UI pipeline](/workflows/ui-pipeline).

## Usage samples

> `$skillui` extract the design system from `https://example.com` into `./design-systems/example`. Summarize colors, type, spacing.

```bash
npx skillui --url https://example.com --out ./design-systems/example
npx skillui --dir ./my-app --name "My App"
```

Deeper capture: `--mode ultra --screens 10` (needs Playwright).

## Expected result

`DESIGN.md` + `tokens/*.json`. Ask the agent to **read** those files before applying styles.

## Related

- [ui-ux-pro-max](/skills/ui-ux-pro-max) · [playwright-cli](/skills/playwright-cli)
