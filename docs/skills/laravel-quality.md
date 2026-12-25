# Laravel Quality

[GitHub](https://github.com/ardavanshamroshan/laravel-quality) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/laravel-quality) · [MIT license](https://github.com/ardavanshamroshan/laravel-quality/blob/main/LICENSE)

I built ten independent skills for Laravel and PHP. Start with a read-only review to see what your agent can establish from a diff. Use a separate refactoring skill when you want code changes.

## Install the review skill

From your project root, run one command for the agent you use. You need Git, Node.js and the [skills CLI](https://github.com/vercel-labs/skills), which npx can fetch for you.

**Codex**

```bash
npx skills add ardavanshamroshan/laravel-quality --skill laravel-quality-review --agent codex
```

**Cursor**

```bash
npx skills add ardavanshamroshan/laravel-quality --skill laravel-quality-review --agent cursor
```

[Manual installation and all ten skills](https://github.com/ardavanshamroshan/laravel-quality#install). Open a new chat in the project after installation.

## Why one order can hide a performance problem

Imagine a Blade view that reads `$order->customer->name` inside a loop. A single order takes two reads with either strategy. With 20 orders and a different customer for each order, lazy loading issues 21 queries. Eager loading fetches the orders and their customers in two.

```php
$orders = Order::with('customer')->get();
```

Try this prompt in a checkout of the [example](https://github.com/ardavanshamroshan/laravel-quality/tree/main/examples/orders) with the review skill installed.

```text
$laravel-quality-review
Trace the query count in examples/orders/compare.php for one order and
twenty orders. Where does the extra query happen? What should a test
check to prove the output stayed the same? Make no edits.
```

Then run the example to check the answer. It uses an in-memory SQLite database and compares every order ID and customer name. These numbers describe this dataset. They do not measure the speed of a production page.

## Choose the right skill

Use **review** for a specific diff, **audit** for recurring design issues, **cleanup** for local simplifications and **refactor** for moving logic across boundaries. Use **readable** to improve presentation while preserving behavior and **test** to plan coverage or verify an isolated test run.

Use **modern** to check compatibility, **migrate** to preserve behavior across interfaces, **security** to implement a specified access rule, and **teach** for guided practice.

[Browse the skill files](https://github.com/ardavanshamroshan/laravel-quality#skills) · [More prompts](https://github.com/ardavanshamroshan/laravel-quality/blob/main/docs/guide.md#prompts)
