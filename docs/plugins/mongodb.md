# Plugin: MongoDB

Skills from the MongoDB Cursor plugin cover connection tuning, schema design, query optimization, Atlas Search / Vector Search, QE size estimation, natural-language querying, and MCP setup.

## When to open which

| Need | Skill direction |
| --- | --- |
| Indexes / slow queries | query optimizer |
| Data model | schema design |
| Search / vectors | search-and-ai |
| MCP wiring | mongodb-mcp-setup |
| Drivers / pools | mongodb-connection |

Use these when the MongoDB plugin is installed; otherwise prefer official MongoDB docs via [Context7](/rules/context7).

## Try it step by step {#practice}

Enable the matching plugin in Cursor and open a fresh chat. Check that the requested skill is available. If it is missing, verify the plugin installation before continuing.

Give the schema design skill two sample documents, then ask the query optimizer to consider the read pattern. You can reason about the example without connecting to a cluster.

```text
Orders have customerId, createdAt and total. We filter by
customerId, sort newest first and show ten rows. Propose a compound
index and describe how to check it with an execution plan. Do not
change the database.
```

**Check the result.** One candidate is `{ customerId: 1, createdAt: -1 }`. Ask how equality on the first field helps the sort. With a saved plan, compare examined keys, examined documents and returned rows. A proposed index alone proves no speedup.
