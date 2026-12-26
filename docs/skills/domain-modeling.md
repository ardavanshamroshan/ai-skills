# `domain-modeling`

[Skill source](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/domain-modeling)

Build and sharpen a project's domain model — glossary and ADRs as terms and decisions crystallise.


## Install this skill

```bash
npx skills@latest add mattpocock/skills --skill=domain-modeling
```

Also pulled in by [grill-with-docs](/skills/grill-with-docs).

## Try it step by step {#practice}

### Prepare the input

Bring one ambiguous term and two concrete cases. Start with one order that ships in two parcels.

### Send this in chat

Open a new chat in the project. Select the skill by name and send the request below. The first line is the selector. If your editor has already selected it, omit that line.

```text
$domain-modeling
An order can ship twice in separate parcels. A parcel may be
returned on its own. Propose glossary entries for Order and
Shipment, with one counterexample. Show the draft before saving.
```

### Check the result

One order can own two shipments. Returning one shipment does not necessarily cancel the order. The definitions should make both statements possible.

**Next check.** Test the terms on an order that has never shipped. If its definition requires a tracking number, separate the shipment-specific field.

[Installation and troubleshooting](/getting-started#first-skill)

## What it does

Active discipline: challenge terms, invent edge-case scenarios, write glossary entries and ADRs the moment they crystallise. Merely *reading* `GLOSSARY.md` is not this skill — any skill can do that in one line.

Creates files lazily:

- First resolved term → create `GLOSSARY.md`
- First ADR-worthy decision → create `docs/adr/`

Glossary stays free of implementation detail. ADRs only when hard to reverse, surprising without context, and a real trade-off.

## When to reach for it

Discussing codebase terminology, editing glossary/ADRs, or when grill-with-docs needs the modeling half.

## Usage samples

> Sharpen Orders vs Shipments vs Fulfillments and update GLOSSARY.md.

> Your code cancels whole Orders but you said partial cancel is allowed — which is right?

## Expected result

Updated `GLOSSARY.md`; occasional ADRs; contradictions with code called out.

## Related

- [grill-with-docs](/skills/grill-with-docs) · [setup-matt-pocock-skills](/skills/setup-matt-pocock-skills)
