# FastAPI Quality

[GitHub](https://github.com/ardavanshamroshan/fastapi-quality) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/fastapi-quality)

I built eight Python and FastAPI skills to follow a request across routes, services and database calls. A review of one endpoint can reveal a repeated query. An audit can show whether the same pattern appears in other modules. Both leave the code untouched.

Use `cleanup` to simplify local code and `refactor` to separate shared logic or change how I/O runs. Compare response fields, status codes and result ordering before and after the change. For an API migration, ask `migrate` which clients need the old contract and how to roll back.

Can an `async def` endpoint still block other requests? Yes. Start with one of the eight FastAPI Quality skills, `$fastapi-quality-review`, to trace the call that does the work.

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
