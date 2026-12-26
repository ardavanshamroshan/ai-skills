# Plugin: Supabase

## Skills

- **`supabase`** — Database, Auth, Edge Functions, Realtime, Storage, Vectors, Cron, Queues, …
- **`supabase-postgres-best-practices`** — Postgres performance and schema guidance

Trigger whenever the task involves Supabase products. Pair with [Context7](/rules/context7) for current API details.

## Try it step by step {#practice}

Enable the matching plugin in Cursor and open a fresh chat. Check that the requested skill is available. If it is missing, verify the plugin installation before continuing.

Use `supabase` for the client request and `supabase-postgres-best-practices` for the underlying SQL. Work from a sample schema with no connection details.

```text
For a table notes(id, title, created_at), draft a read-only query
for the latest five titles. Show the matching Supabase client call
and SQL. Break ties with id. Do not execute.
```

**Check the result.** Both examples should order by `created_at` descending and then `id` in the same agreed direction and limit the result to five. Give two rows the same timestamp and compare which comes first. If results vary, check the secondary order and null handling.
