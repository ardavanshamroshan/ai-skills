# Plugin: Postman

When doing non-trivial API work, the Postman plugin’s **`api-engineer`** skill is the default entry point and routes to specialized skills.

## Common skills

| Skill | Use |
| --- | --- |
| `api-engineer` | Orchestrator for design/implement/mock/test/monitor/docs |
| `bootstrap` | Link repo ↔ Postman workspace |
| `api-testing` / `api-mocking` / `api-monitoring` | Test, mock, monitor |
| `api-documentation` | Contract docs |
| `flows` | Postman Flows |
| `ci-integration` | CI gates |
| `variables` | Secret/value scoping |

## Result

Consistent API engineering workflow tied to Postman collections, environments, and monitors — not ad-hoc curl only.

## Try it step by step {#practice}

Enable the matching plugin in Cursor and open a fresh chat. Check that the requested skill is available. If it is missing, verify the plugin installation before continuing.

Start with an API description for a read-only order lookup. Use synthetic values in a local, unpublished collection. Choose `api-engineer` for the plan, `api-mocking` for examples, `api-testing` for assertions and `api-documentation` for the final contract.

```text
Use api-engineer to draft a collection for GET /orders/42. The success body is {"id":42,"total":900}. A missing order returns 404. Give two mock examples and matching assertions. Do not send requests or publish.
```

**Check the result.** The success test should check both ID and total. The missing-order test should check 404 independently. Change 900 to 901 in only the mock. The proposed success check should now fail. Keep the two cases separate when adding environment variables.
