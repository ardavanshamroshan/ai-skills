# AI skills and coding workflows

[English guide](https://ardavanshamroshan.github.io/ai-skills/) · [راهنمای فارسی](docs/fa/index.md) · [Getting started](docs/getting-started.md)

## Skills I built

- [Laravel Quality](https://github.com/ardavanshamroshan/laravel-quality) includes eight independent Laravel and PHP skills for Codex and Cursor. [English quickstart](docs/skills/laravel-quality.md) · [راهنمای فارسی](docs/fa/skills/laravel-quality.md) · [Runnable Eloquent example](https://github.com/ardavanshamroshan/laravel-quality/tree/main/examples/orders)
- [Farsi RTL Responses](farsi-rtl-responses/) separates right-to-left explanations from left-to-right commands and code. See the [formatting example](farsi-rtl-responses/README.md).
- [Model Routing](https://github.com/ardavanshamroshan/model-routing) recommends a model and reasoning level for a coding task. You control the final selection.

## Workflows and third-party tools

Start with the [UI workflow](docs/workflows/ui-pipeline.md). The handbook also documents planning, review and research. The catalog lists tools installed in my environment. Third-party skills and plugins belong to their respective authors.

| Section | Contents |
| --- | --- |
| Getting started | Skill vs CLI vs rule; install model; quick matrix |
| Catalog | All skills discovered under `~/.agents/skills` and `~/.cursor/skills` |
| Featured skill pages | Install, samples, results, links |
| Workflows | UI pipeline, grilling/planning, review, research |
| Rules | context7, graphify, caveman, farsi-rtl |
| Plugins | Postman, MongoDB, Supabase |

## Local development

```bash
npm ci
npm run dev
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

## Skill versus executable

A skill gives the agent instructions. A CLI executable does the work. Installing a skill does not necessarily install its CLI. See [Getting started](docs/getting-started.md).

## Legacy quick guide

The previous Codex-focused install notes for Playwright, Unslop, Strix, SkillUI, Context7, and UI UX Pro Max now live as first-class pages under `docs/skills/` and `docs/workflows/ui-pipeline.md`.
