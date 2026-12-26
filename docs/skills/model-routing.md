# Model Routing

[Skill source](https://github.com/ardavanshamroshan/model-routing/blob/main/model-routing/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/model-routing)

I built Model Routing because fixing a typo and diagnosing a duplicate order can each end in a one-line change. The second task may require tracing several requests through a transaction. The skill weighs scope, uncertainty and the impact of a mistake, then explains its recommendation. You choose the model in your editor. The skill cannot switch it or check live prices.

## Install

With Git and Node.js installed, run this command from the project root. For Cursor, replace `codex` with `cursor`.

```bash
npx skills add ardavanshamroshan/model-routing --skill model-routing --agent codex
```

In Cursor, you can also enable the [project rule](https://github.com/ardavanshamroshan/model-routing/blob/main/rules/model-routing.mdc) for automatic recommendations. The [installation guide](https://github.com/ardavanshamroshan/model-routing#installation) covers both options.

## Example request

> `model-routing` Compare the effort needed to correct a typo with the effort needed to diagnose duplicate orders after concurrent retries. Recommend a setting for each and explain why.

A typo usually needs little reasoning. Duplicate orders may require tracing several requests and the order of database writes. Look for an explanation of how that uncertainty affects the recommendation.

In the [example policy](https://github.com/ardavanshamroshan/model-routing#routing-policy), a typo calls for low effort. Adding a required checkout field, validation and tests calls for medium effort. Investigating concurrent orders calls for high effort. Adapt the policy to the models available in your editor.
