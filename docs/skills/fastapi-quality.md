# FastAPI Quality

[GitHub](https://github.com/ardavanshamroshan/fastapi-quality) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/fastapi-quality)

I built eight Python and FastAPI skills to follow a request across routes, services and database calls. A review of one endpoint can reveal a repeated query. An audit can show whether the same pattern appears in other modules. Both leave the code untouched.

Use `cleanup` to simplify local code and `refactor` to separate shared logic or change how I/O runs. Compare response fields, status codes and result ordering before and after the change. For an API migration, ask `migrate` which clients need the old contract and how to roll back.

Can an `async def` endpoint still block other requests? Yes. Start with one of the eight FastAPI Quality skills, `$fastapi-quality-review`, to trace the call that does the work.

[Skill table](#skills) · [Installation options](#install-more) · [First prompt](#first-run) · [Practice](#practice)

## Choose a skill {#skills}

Select a name to jump to a complete prompt and a check. Each skill works independently. Only `review` and `audit` are dedicated read-only assessments. For a first pass, the prompts below ask for a proposal or explanation in chat.

| Skill | When to use it |
| --- | --- |
| [`review`](#use-review) | Trace one request without edits |
| [`audit`](#use-audit) | Compare work across modules |
| [`cleanup`](#use-cleanup) | Simplify a local branch |
| [`refactor`](#use-refactor) | Change I/O or shared responsibilities |
| [`modern`](#use-modern) | Check framework compatibility |
| [`security`](#use-security) | Enforce a specified access rule |
| [`migrate`](#use-migrate) | Plan a staged API rollout |
| [`teach`](#use-teach) | Understand scheduling with an exercise |

## Install the review skill

For a first installation on macOS or Linux, clone the repository and copy the complete review folder. For Cursor, use `$HOME/.cursor/skills` as the destination.

```bash
git clone https://github.com/ardavanshamroshan/fastapi-quality.git
cd fastapi-quality
dest="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$dest"
cp -Rn skills/fastapi-quality-review "$dest/"
```

The copy skips existing files. For an update, [compare your installed copy with the repository](https://github.com/ardavanshamroshan/fastapi-quality#install). Open a fresh chat in your project.

## Install another skill or the whole collection {#install-more}

From the cloned repository, choose **one** copy command after setting the destination. The first copies only `migrate`. The second copies all eight skills.

```bash
dest="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$dest"
```

```bash
cp -Rn skills/fastapi-quality-migrate "$dest/"
```

```bash
cp -Rn skills/fastapi-quality-* "$dest/"
```

For Cursor set `dest="$HOME/.cursor/skills"` before creating the directory. Copy whole folders. These commands skip existing files, so compare versions before upgrading.

## Run your first prompt {#first-run}

1. Open a fresh agent chat in the target project. In Codex type `$` and select the installed name. In Cursor choose the matching skill in the chat menu or request it by its full name.
2. Attach the relevant diff, module or example. Paste the task in **chat**. The first line below selects the skill in Codex. If you already selected it, paste only the request.
3. Compare the reply with the check under the prompt before accepting a patch. If the name is missing, verify that its folder contains `SKILL.md` and reopen the project.

## Trace one request

Suppose a route calls a regular Python function that reads from a database.

```python
@router.get("/summary")
async def summary():
    return read_summary()
```

Try this prompt with the route and helper available in your project.

```text
$fastapi-quality-review
Trace GET /summary to the database driver. Cite each call.
Which operation could block the event loop?
Use source only. List missing evidence and make no edits.
```

**Check the answer.** A direct call to a regular helper runs on the calling thread. If the driver waits synchronously for a query, other work on that event loop waits too. If the reviewer can only see the route, the driver is still unknown. A helper that returns a cached value might never touch the database.

FastAPI handles a regular `def` route that it invokes differently. It runs that route in a thread pool. Before changing the route, check how the session is created and whether the driver can safely run there. See [FastAPI’s explanation of utility functions](https://fastapi.tiangolo.com/async/#other-utility-functions).

## Choose the next skill

Use `review` for a change, `audit` for a wider assessment and `teach` for a worked example. Choose `cleanup` for local simplifications or `refactor` for changes to how work is divided. Use `modern` to check version compatibility, `migrate` to plan an API transition and `security` to implement a specified protection requirement.

[All eight skill names and instructions](https://github.com/ardavanshamroshan/fastapi-quality#skills)

## Try a second request {#second-request}

For the `/summary` example above, imagine the helper waits synchronously for a database response. Ask what happens if a second request arrives on the same event loop. Then replace that assumption with a cached result. A good explanation changes with the evidence. Before moving a session to a thread, check the driver and session lifecycle.

If the helper performs blocking I/O and both the driver and session can run safely in a worker thread, a regular route can be a candidate. FastAPI dispatches it to the thread pool. First check whether another caller awaits the handler directly.

```diff
- async def summary():
+ def summary():
      return read_summary()
```

With an asynchronous driver, investigate awaiting the operation instead. Verify response parity, competing requests and session cleanup before claiming an improvement.

## Prompts and result checks {#practice}

Pick one example at a time. If you land here from the catalog, [check the installation options](#install-more) first. Use the complete name on the first line to find that skill. The rest of the block is the task.

### `review` — Trace one request without edits {#use-review}

```text
$fastapi-quality-review
Review GET /summary from the route to the driver. Identify direct
synchronous calls and missing evidence. Read source only. No
imports, tests or edits.
```

**Check the result.** A regular helper called from an async route runs in the caller’s context. Without the helper’s body, the reviewer cannot know whether it waits for I/O.

[Skill instructions](https://github.com/ardavanshamroshan/fastapi-quality/blob/main/skills/fastapi-quality-review/SKILL.md) · [Back to the table](#skills)

### `audit` — Compare work across modules {#use-audit}

```text
$fastapi-quality-audit
Map database calls in the summary and export modules. List which
routes and workers share helpers, how sessions are created and what
you could not trace. Report only.
```

**Check the result.** Expect separate paths for the API and worker. If only one caller was inspected, narrow any claim about the full application.

[Skill instructions](https://github.com/ardavanshamroshan/fastapi-quality/blob/main/skills/fastapi-quality-audit/SKILL.md) · [Back to the table](#skills)

### `cleanup` — Simplify a local branch {#use-cleanup}

```text
$fastapi-quality-cleanup
Both branches return an empty list when the result is empty. Show
what you would check before removing one branch. Do not edit files.
```

**Check the result.** Compare status, headers, logging and cleanup as well as the body. Preserve any branch that closes a session or records a distinct event.

[Skill instructions](https://github.com/ardavanshamroshan/fastapi-quality/blob/main/skills/fastapi-quality-cleanup/SKILL.md) · [Back to the table](#skills)

### `refactor` — Change I/O or shared responsibilities {#use-refactor}

```text
$fastapi-quality-refactor
The summary endpoint fetches a customer once per row. Propose a
batched lookup and show how to rebuild rows in input order. Include
missing and repeated IDs. Chat only.
```

**Check the result.** For input [7, 2, 7], the response must still have the original order and duplicates. Confirm what the existing endpoint does when ID 2 is absent.

[Skill instructions](https://github.com/ardavanshamroshan/fastapi-quality/blob/main/skills/fastapi-quality-refactor/SKILL.md) · [Back to the table](#skills)

### `modern` — Check framework compatibility {#use-modern}

```text
$fastapi-quality-modern
Read the dependency manifest and lockfile. Identify the pinned
Python, FastAPI and Pydantic versions where available. Which
response models need review before an upgrade? No installs.
```

**Check the result.** Ask for one concrete field and the serialization behavior to compare. Require a versioned reference for a claimed deprecation.

[Skill instructions](https://github.com/ardavanshamroshan/fastapi-quality/blob/main/skills/fastapi-quality-modern/SKILL.md) · [Back to the table](#skills)

### `security` — Enforce a specified access rule {#use-security}

```text
$fastapi-quality-security
Only a report owner can download it. Sketch a FastAPI dependency
that enforces this rule using the existing user dependency. Include
allowed and denied examples.
```

**Check the result.** The rule needs both the current user and the report owner. Match the project’s error contract and ensure no report data appears in a denied response.

[Skill instructions](https://github.com/ardavanshamroshan/fastapi-quality/blob/main/skills/fastapi-quality-security/SKILL.md) · [Back to the table](#skills)

### `migrate` — Plan a staged API rollout {#use-migrate}

```text
$fastapi-quality-migrate
Version 1 returns total in cents. Version 2 adds currency and
renames total to amount_cents. Plan client migration, compatibility
checks and rollback. No edits.
```

**Check the result.** A legacy client must still read total. Compare a 125-cent example in both versions and identify the signal for pausing rollout.

[Skill instructions](https://github.com/ardavanshamroshan/fastapi-quality/blob/main/skills/fastapi-quality-migrate/SKILL.md) · [Back to the table](#skills)

### `teach` — Understand scheduling with an exercise {#use-teach}

```text
$fastapi-quality-teach
Compare an async route calling a synchronous helper directly with a
def route invoked by FastAPI. Ask me where each runs before giving
the answer.
```

**Check the result.** FastAPI can dispatch a regular route to a thread pool. A direct helper call stays with its caller. Explain why session ownership matters before moving work.

[Skill instructions](https://github.com/ardavanshamroshan/fastapi-quality/blob/main/skills/fastapi-quality-teach/SKILL.md) · [Back to the table](#skills)
