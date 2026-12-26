# Rule: farsi-rtl-responses

Primary reply language: **Farsi**. Technical identifiers stay English.

## Hard separation

- Farsi prose → RTL (`<div dir="rtl">`)
- Shell / code / paths → own LTR fenced blocks
- Never put full commands inline inside RTL paragraphs

Also available as a skill: [farsi-rtl-responses](/skills/farsi-rtl-responses).

Rule: `~/.cursor/rules/farsi-rtl-responses.mdc`.

## Try it step by step {#practice}

Open a new conversation with the rule enabled. Omit the skill name to check whether the rule takes effect on its own.

Use a path with both slashes and a file extension.

```text
Explain how to read docs/fa/index.md in Persian. Include the exact
path on its own line.
```

**Check the result.** Copy the path. It should remain `docs/fa/index.md` with no extra punctuation. Check the [skill example](/skills/farsi-rtl-responses#practice) for a command.
