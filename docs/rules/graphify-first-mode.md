# Rule: graphify-first-mode

Stronger always-on variant of [graphify](/rules/graphify): never begin coding until Graphify analysis is complete when the graph exists.

## Before changes, report

- Relevant communities / nodes
- Dependency path
- Affected components
- Risk / blast radius

Rule file: `~/.cursor/rules/graphify-first-mode.mdc`.

## Try it step by step {#practice}

Open a new conversation with the rule enabled. Omit the skill name to check whether the rule takes effect on its own.

Pick a change that could affect more than one caller.

```text
Before any edits, trace callers of calculateTotal in the available
graph. Show affected modules, one dependency path and the evidence
still needed. Wait for review.
```

**Check the result.** A good plan distinguishes confirmed callers from uncertain ones. Compare the path with one reference in code before approving any edits.
