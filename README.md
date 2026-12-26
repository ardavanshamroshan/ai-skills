<div align="center">
  <img src=".github/readme/banner.png" alt="AI Skills Handbook" width="100%">
</div>

# AI skills and coding workflows

I started this handbook when I kept forgetting which skill to call for a particular task. It now covers the tools I built for Codex and Cursor, the third-party skills I use alongside them and the checks I run before accepting a change. Pick a task, install one skill and try its sample prompt.

[English guide](https://ardavanshamroshan.github.io/ai-skills/) · [راهنمای فارسی](https://ardavanshamroshan.github.io/ai-skills/fa/) · [Getting started](docs/getting-started.md) · [معرفی فارسی](README.fa.md)

## Try a read-only Laravel review

From a Laravel project with Node.js and Git, install the review skill for Codex.

```bash
npx skills add ardavanshamroshan/laravel-quality --skill laravel-quality-review --agent codex
```

Open a new chat in the project and select the skill.

```text
$laravel-quality-review
Trace the queries in my order listing. Where is each customer loaded?
Compare one order with twenty. Suggest a regression test without editing files.
```

The [SQLite example](https://github.com/ardavanshamroshan/laravel-quality/tree/main/examples/orders) gives you a reference case. Lazy loading runs 21 queries for 20 orders. Eager loading runs two and returns the same rows. Check the actual counts in your own project.

## Skills I built

- [Laravel Quality](https://github.com/ardavanshamroshan/laravel-quality) offers ten independent skills for auditing Laravel projects, cleaning up PHP, refactoring and writing tests. [English quickstart](docs/skills/laravel-quality.md) · [راهنمای فارسی](docs/fa/skills/laravel-quality.md) · [Runnable Eloquent example](https://github.com/ardavanshamroshan/laravel-quality/tree/main/examples/orders)
- [FastAPI Quality](https://github.com/ardavanshamroshan/fastapi-quality) offers eight skills for reviewing async code, improving database calls and planning API migrations. [English guide](docs/skills/fastapi-quality.md) · [راهنمای فارسی](docs/fa/skills/fastapi-quality.md)
- [Persian Content & RTL UI](https://github.com/ardavanshamroshan/persian-rtl-ui) edits Persian prose, fixes right-to-left interfaces or checks both together. [English guide](docs/skills/persian-rtl-ui.md) · [راهنمای فارسی](docs/fa/skills/persian-rtl-ui.md)
- [Farsi RTL Responses](farsi-rtl-responses/) separates right-to-left explanations from left-to-right commands and code. See the [formatting example](farsi-rtl-responses/README.md).
- [Model Routing](https://github.com/ardavanshamroshan/model-routing) recommends a model and reasoning level for a coding task. You control the final selection. [English guide](docs/skills/model-routing.md) · [راهنمای فارسی](docs/fa/skills/model-routing.md)

## Workflows and third-party tools

Start with the [UI workflow](docs/workflows/ui-pipeline.md). The handbook also documents planning, review and research. The catalog lists tools installed in my environment. Third-party skills and plugins belong to their respective authors.

[Browse the catalog](docs/catalog.md) · [Explore workflows](docs/workflows/) · [Rules](docs/rules/) · [Plugins](docs/plugins/)

A skill gives an agent instructions. If a workflow also uses a command-line tool, follow the tool’s installation steps separately.

## Local development

```bash
npm ci
npm run dev
# Stop the development server, then check the static build.
npm run build
```

Regenerate the machine catalog JSON (after installing/removing skills):

```bash
npm run catalog
```

Review the generated catalog before publishing. Edit featured pages under `docs/skills/` and check both languages with `npm run build`.

## Deploy

Push to `main` runs `.github/workflows/deploy.yml` and publishes to GitHub Pages at `/ai-skills/`.

Enable **Settings → Pages → GitHub Actions** on the repository after the first push.
