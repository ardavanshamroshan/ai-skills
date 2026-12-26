# `caveman-stats`

[Skill source](https://github.com/JuliusBrussee/caveman/blob/main/skills/caveman-stats/SKILL.md) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/skills/caveman-stats)

Check recorded token usage for a Claude Code session. Reporting by mode depends on the tracking data available in that session.

## Install

With Git and Node.js installed, run this command from the project root. This example targets Claude Code.

```bash
npx skills add JuliusBrussee/caveman --skill caveman-stats --agent claude-code
```

## Try it step by step {#practice}

### Prepare the input

Use a Claude Code session with recorded activity. The standalone skill provides instructions. Detailed attribution depends on the Caveman tracker hook being available.

### Send this in chat

Run `/caveman-stats` in the session you want to measure. Ask the follow-up in the same chat. A new session would have different counters.

```text
/caveman-stats
```

Then ask the follow-up.

```text
Report recorded output tokens and cache reads for this session.
Separate missing measurements from zero. Do not estimate savings.
```

### Check the result

A report can give recorded counts and any available mode attribution. Without a measured comparison there is no supported percentage saved.

**Next check.** If the hook supplied no data, use the host’s own usage report or mark the measurement unavailable. A missing count is not zero.

[Installation and troubleshooting](/getting-started#first-skill)

## Example request

> `caveman-stats` Show the recorded output and cache reads for this session. Flag any missing measurements.
