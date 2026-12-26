# Laravel Quality

[GitHub](https://github.com/ardavanshamroshan/laravel-quality) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/laravel-quality) · [MIT license](https://github.com/ardavanshamroshan/laravel-quality/blob/main/LICENSE)

I built ten independent skills for PHP and Laravel so I could ask different questions at each stage of a change. Where is the discount calculated? Can I move that logic without changing an order total? Which test would catch a mistake?

For a single change, start with `review`. For recurring issues across a module, choose `audit`. Both report findings without editing files. I use `cleanup` for local simplifications and `refactor` when logic belongs in a different place. Before moving a calculation, record the totals for valid and expired discounts and check both again afterwards.

[Skill table](#skills) · [Installation options](#install-more) · [First prompt](#first-run) · [Practice](#practice)

## Choose a skill {#skills}

Select a name to jump to a complete prompt and a check. Each skill works independently. Only `review` and `audit` are dedicated read-only assessments. For a first pass, the prompts below ask for a proposal or explanation in chat.

**New in v4.** Use `readable` for presentation, `test` for coverage and `cleanup` for comments. A change to a team convention, such as moving validation into a Form Request, needs a different justification from a runtime defect.

| Skill | When to use it |
| --- | --- |
| [`review`](#use-review) | Review a change without edits |
| [`audit`](#use-audit) | Find recurring design problems |
| [`cleanup`](#use-cleanup) | Remove verified clutter |
| [`readable`](#use-readable) | Clarify names and formatting |
| [`test`](#use-test) | Plan or write regression tests |
| [`refactor`](#use-refactor) | Move logic while preserving behavior |
| [`modern`](#use-modern) | Check upgrade compatibility |
| [`security`](#use-security) | Implement a defined permission |
| [`migrate`](#use-migrate) | Move a workflow to another interface |
| [`teach`](#use-teach) | Practice with a worked example |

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

## Install another skill or the whole collection {#install-more}

For one skill, replace `laravel-quality-review` in the command above with the full name shown in a prompt, without the dollar sign. For example, choose the testing skill or install all ten. Run **one** of these alternatives.

```bash
npx skills add ardavanshamroshan/laravel-quality --skill laravel-quality-test --agent codex
```

```bash
npx skills add ardavanshamroshan/laravel-quality --skill '*' --agent codex
```

For Cursor, replace `codex` with `cursor`. If upgrading from v3, update existing folders as well. Keep the references and license with each skill.

## Run your first prompt {#first-run}

1. Open a fresh agent chat in the target project. In Codex type `$` and select the installed name. In Cursor choose the matching skill in the chat menu or request it by its full name.
2. Attach the relevant diff, module or example. Paste the task in **chat**. The first line of each chat example selects the skill in Codex. If you already selected it, paste only the request.
3. Compare the reply with the check under the prompt before accepting a patch. If the name is missing, verify that its folder contains `SKILL.md` and reopen the project.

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

Use **review** for a specific diff, **audit** for recurring design issues, **cleanup** for local simplifications and **refactor** for moving logic across boundaries. Use **readable** to improve presentation while preserving behavior and **test** to plan coverage, write regression tests or verify an isolated run.

Use **modern** to check compatibility, **migrate** to preserve behavior across interfaces, **security** to implement a specified access rule, and **teach** for guided practice.

[Browse the skill files](https://github.com/ardavanshamroshan/laravel-quality#skills) · [More prompts](https://github.com/ardavanshamroshan/laravel-quality/blob/main/docs/guide.md#prompts)

I wrote about this example in [Why one order can hide an Eloquent N+1 problem](https://laravel-news.com/community/why-one-order-can-hide-an-eloquent-n1-problem-20671) for Laravel News Community.

## Audit an orders module

With `laravel-quality-audit` installed, try a wider request.

> `$laravel-quality-audit` Find duplicated discount logic across the orders module. Cite the files, recommend which part to refactor first and explain why. Make no edits.

Check that both paths apply the same business rule before combining them. A discount on the order date may differ from one calculated at payment time.

You can also compare the skills on a single change. Start with [audit](#use-audit) to locate a duplicated discount rule. Ask [test](#use-test) for a case that distinguishes valid and expired coupons. Only then ask [refactor](#use-refactor) for the smallest patch. Finish with [review](#use-review) on the actual diff.

## Run the orders example {#orders-demo}

Use a checkout of the Laravel Quality repository with Composer, PHP 8.2 or newer and PDO SQLite. From its root, run the following in a terminal. The script uses synthetic rows in memory.

```bash
cd examples/orders
composer install --no-plugins --no-scripts
php compare.php
```

| Orders | Lazy reads | Eager reads | IDs and names |
| --- | --- | --- | --- |
| 1 | 2 | 2 | Same |
| 20 | 21 | 2 | Same |

## Prompts and result checks {#practice}

Pick one example at a time. If you land here from the catalog, [check the installation options](#install-more) first. Use the complete name on the first line to find that skill. The rest of the block is the task.

### `review` — Review a change without edits {#use-review}

```text
$laravel-quality-review
Read this change only. A Blade loop now prints $order->customer->name. Orders come from Order::all(). What changes as the list grows? State your assumptions.
```

**Check the result.** With default lazy loading, 20 orders with distinct customers can trigger 21 reads. Ask which relation is already loaded before applying that count to a live page.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-review/SKILL.md) · [Back to the table](#skills)

### `audit` — Find recurring design problems {#use-audit}

```text
$laravel-quality-audit
Inspect the order module and its tests. Map every place that
calculates a discount. Cite file paths and rank duplicated rules by
impact. Report only.
```

**Check the result.** Open two cited locations. A discount at checkout and a refund adjustment may look alike but follow different rules. Ask what the audit could not inspect.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-audit/SKILL.md) · [Back to the table](#skills)

### `cleanup` — Remove verified clutter {#use-cleanup}

```text
$laravel-quality-cleanup
Review comments around order totals. Keep explanations of rounding
and tool directives. List redundant comments and evidence for each
removal. Do not edit yet.
```

**Check the result.** A note repeating the assignment can go. A note explaining why tax rounds per line matters. Approve only the specific removals you checked.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-cleanup/SKILL.md) · [Back to the table](#skills)

### `readable` — Clarify names and formatting {#use-readable}

```text
$laravel-quality-readable
Show a clearer layout for Order::where('paid', true)->orderBy('id')->get() in chat. Keep the chain, arguments and behavior. Leave comments intact.
```

**Check the result.** Compare each method in order. Line breaks are fine. Adding pagination or changing the sort is a separate change.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-readable/SKILL.md) · [Back to the table](#skills)

### `test` — Plan or write regression tests {#use-test}

```text
$laravel-quality-test
A 1000-unit order gets 10% off with a valid coupon and no discount
after expiry. Draft test cases, inputs and assertions. Do not run
anything.
```

**Check the result.** The totals should be 900 and 1000. Freeze time on either side of expiry. Specify the rule for the exact expiry instant before asserting it.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-test/SKILL.md) · [Back to the table](#skills)

### `refactor` — Move logic while preserving behavior {#use-refactor}

```text
$laravel-quality-refactor
Propose a minimal change to load customers before rendering the
orders view. Preserve filters, policy checks, row order and
missing-customer behavior. Show the diff in chat.
```

**Check the result.** Look for eager loading on the existing query. Compare IDs and names for one and twenty orders. If the view changes what it displays, revisit the diff.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-refactor/SKILL.md) · [Back to the table](#skills)

### `modern` — Check upgrade compatibility {#use-modern}

```text
$laravel-quality-modern
Read composer.json and composer.lock. Compare the PHP constraint
with the installed Laravel version and list what you still need to
verify before upgrading. No dependency changes.
```

**Check the result.** Separate allowed versions, locked versions and the running PHP version. A lockfile alone cannot establish the production runtime.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-modern/SKILL.md) · [Back to the table](#skills)

### `security` — Implement a defined permission {#use-security}

```text
$laravel-quality-security
Only the owner may cancel a pending order. Draft a Laravel policy
and examples for the owner, another user and a shipped order. Keep
the existing response format.
```

**Check the result.** Allow only the pending order belonging to the caller. Confirm that a denied request leaves the order unchanged. Ask for the existing status names before adopting code.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-security/SKILL.md) · [Back to the table](#skills)

### `migrate` — Move a workflow to another interface {#use-migrate}

```text
$laravel-quality-migrate
Plan an API version of our checkout form. Compare validation,
authorization, duplicate submissions and transaction boundaries.
Keep the form working. No edits.
```

**Check the result.** Expect a parity table. A redirect and JSON can represent the same outcome. For a retry, compare the stored order ID and stock in both flows.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-migrate/SKILL.md) · [Back to the table](#skills)

### `teach` — Practice with a worked example {#use-teach}

```text
$laravel-quality-teach
Teach me why one order hides an N+1 query. Ask me to predict the
counts for three orders with different customers. Wait before
revealing the answer.
```

**Check the result.** Under the example’s assumptions, lazy loading takes four reads and eager loading takes two. Explain which read fetched the orders and which fetched customers.

[Skill instructions](https://github.com/ardavanshamroshan/laravel-quality/blob/main/skills/laravel-quality-teach/SKILL.md) · [Back to the table](#skills)
