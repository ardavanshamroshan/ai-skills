# Persian Content & RTL UI

[GitHub](https://github.com/ardavanshamroshan/persian-rtl-ui) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/persian-rtl-ui)

A Persian sentence can have two independent problems. A word may need a half-space, and the file path beside it may display in the wrong order. The skill `$persian-rtl-ui` lets you fix either problem separately or check both together.

## Install once

Run this command from your project with Node.js installed, then open a fresh Codex chat.

```bash
npx skills add ardavanshamroshan/persian-rtl-ui --skill persian-rtl-ui --agent codex
```

If you installed it manually, update that copy. For Cursor, copy the [project rule](https://github.com/ardavanshamroshan/persian-rtl-ui/blob/main/rules/persian-rtl-ui.mdc) into `.cursor/rules/` and use `@persian-rtl-ui` with the same mode names.

## Edit the sentence

Use `$persian-rtl-ui persian content` to proofread the text while keeping the layout unchanged.

**Before**

<p lang="fa" dir="rtl">می توانید فایل <code dir="ltr">docs/fa/index.md</code> را باز کنید.</p>

**After**

<p lang="fa" dir="rtl">می‌توانید فایل <code dir="ltr">docs/fa/index.md</code> را باز کنید.</p>

The ordinary space after <bdi lang="fa" dir="rtl">می</bdi> becomes a zero-width non-joiner (`U+200C`). Copy the path from both lines. It should be identical.

## Check the interface

Use `$persian-rtl-ui persian rtl ui` to keep the wording intact and adjust the markup. Give the sentence its natural reading direction and isolate the path.

```html
<p lang="fa" dir="rtl">
  می‌توانید فایل <bdi dir="ltr">docs/fa/index.md</bdi> را باز کنید.
</p>
```

At phone width, check the order of the slashes and the position of the final period. Copy the path again and compare it with `docs/fa/index.md`.

## Review both

For a bilingual page, try `$persian-rtl-ui both`. Ask for a separate list of writing and layout changes, then check the revised text at desktop and mobile widths.

For Persian replies in chat with English commands, see [Farsi RTL Responses](/skills/farsi-rtl-responses).
