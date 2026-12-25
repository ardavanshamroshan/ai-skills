# Model Routing

[Skill source](https://github.com/ardavanshamroshan/model-routing/blob/main/model-routing/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/model-routing)

Choose a Codex model and reasoning level based on the scope of the task and the cost of a mistake. You decide whether to apply the recommendation.

## Install

With Git and Node.js installed, run this command from the project root. For Cursor, replace `codex` with `cursor`.

```bash
npx skills add ardavanshamroshan/model-routing --skill model-routing --agent codex
```

## Example request

> `model-routing` Compare the effort needed to correct a typo with the effort needed to diagnose duplicate orders after concurrent retries. Recommend a setting for each and explain why.

A typo usually needs little reasoning. Duplicate orders may require tracing several requests and the order of database writes. Look for an explanation of how that uncertainty affects the recommendation.
