# Getting started

I started this handbook when I could remember what I wanted to do but kept forgetting which skill to call. I now start with a task and decide what evidence would convince me it worked.

For a module with duplicated business rules, start with [Laravel Quality](/skills/laravel-quality). For slow requests, try [FastAPI Quality](/skills/fastapi-quality). For bilingual lessons, choose [Persian Content & RTL UI](/skills/persian-rtl-ui). If the scope is unclear, [Model Routing](/skills/model-routing) can help you choose a reasoning level.

## Skill vs executable vs rule

| Kind | What it is | Example |
| --- | --- | --- |
| **Skill** | Markdown instructions the agent loads (`SKILL.md`) | `grill-me`, `deslop` |
| **CLI / executable** | Binary or `npx` tool that does the work | `playwright-cli`, `ctx7`, `strix` |
| **Rule** | Always-on guidance (Cursor rules / AGENTS hooks) | `context7.mdc`, `graphify.mdc` |
| **Plugin skill** | Shipped inside a Cursor plugin cache | Postman `api-engineer` |

Installing a skill does **not** always install its CLI. Check the prerequisites in the guide before running a separate tool.

## Install a skill

With Git and Node.js installed, run this example from your project root to add [find-skills](/skills/find-skills) for Cursor. For Codex, replace `cursor` with `codex`. Review the selected source before confirming.

```bash
npx skills add vercel-labs/skills --skill find-skills --agent cursor
```

Useful flags:

- `-g` — user-level (global)
- `-y` — non-interactive
- `-s` — specific skill(s)
- `-a cursor` — link for Cursor
- `-l` — list skills in a repo without installing

Discover skills: [skills.sh](https://skills.sh/) or `npx skills find design`.

## Your first skill from start to finish {#first-skill}

1. Pick a small task. Start by finding a GSAP skill without adding it to your project. The installation example above sets up `find-skills` itself.
2. Run the installation command in a **terminal** in the project folder. Use the agent you intend to open. Review the selected files and confirm the destination.
3. Start a fresh **chat** in that project. In Codex type `$` and select the installed name. In Cursor use the skill picker or request the skill by name. Slash commands depend on the host. A selector belongs in chat, never in the shell.
4. Send this request with `find-skills` selected.

```text
Find the skill for overlapping GSAP tweens.
Return the repository and the exact skill name. Do not install it.
```

Look for `greensock/gsap-skills` and `gsap-timeline`. Compare the response with the [timeline exercise](/skills/gsap-timeline#practice). For a real project, review the proposed diff and repeat one boundary case before accepting changes.

### If the skill is missing

Check the target agent, project root and the folder containing `SKILL.md`. Reopen the project after installation. Keep one current copy with its references. If the instructions load but a command is missing, check the separate executable or plugin first. If an answer claims to have run a test, ask for the command, output and skipped cases.

## After install

1. Start a **new agent chat** so the harness rediscovers skills.
2. Invoke explicitly (`$name`, `/name`, or “use X”).
3. For engineering skills in this set, run `/setup-matt-pocock-skills` once per repo.

## Quick matrix

| Tool | Use for | Invoke | Separate CLI? |
| --- | --- | --- | --- |
| Context7 / find-docs | Current library docs | `$find-docs` | `npx ctx7` |
| deslop | Clean AI code slop | `$deslop` | no |
| unslop | Clean AI prose | `$unslop` | no |
| grill-me | Stress-test a plan | `/grill-me` | no |
| grill-with-docs | Grill + glossary/ADRs | `/grill-with-docs` | no |
| handoff | Portable session brief | `/handoff` | no |
| code-review | Standards + Spec review | `/code-review against main` | no |
| Playwright CLI | Browser checks | “use playwright-cli” | yes |
| Strix | Authorized pentest | `$penetration-testing-with-strix` | yes |
| SkillUI | Extract design system | `$skillui` | `npx skillui` |
| UI UX Pro Max | UI design intelligence | `$ui-ux-pro-max` | Python search script |

## Related sites

- [System Design](https://ardavanshamroshan.github.io/system-design/)
- [Database Engineering](https://ardavanshamroshan.github.io/database-engineering-fundumentals/)
