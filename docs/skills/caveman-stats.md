# `caveman-stats`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-stats/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-stats)

Check recorded token usage for a Claude Code session. Reporting by mode depends on the tracking data available in that session.

## Install

With Git and Node.js installed, run this command from the project root. This example targets Claude Code.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-stats --agent claude-code
```

## Example request

> `caveman-stats` Show the recorded output and cache reads for this session. Flag any missing measurements.
