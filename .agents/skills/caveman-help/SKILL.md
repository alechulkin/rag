---
name: caveman-help
description: >
  Quick-reference card for all caveman modes, skills, and commands.
  One-shot display, not a persistent mode. Use only when the user asks
  for caveman help. This repository has no /caveman slash command and no
  Caveman hook in .cursor/hooks.json.
---

# Caveman Help

Display this reference card when invoked. One-shot — do NOT change mode, write flag files, register hooks, or persist anything. Formal reviews, verification reports, verification evidence, source code, commands, error reports, security findings, audit evidence, and specifications stay in full language. Do not switch the session into caveman unless the user explicitly asked for that mode.

This repository has no `/caveman`, `/caveman-help`, `/caveman-commit`,
`/caveman-review`, `/caveman-compress`, or `/caveman-stats` slash
commands, and no Caveman hook in `.cursor/hooks.json`. Invoke the
matching skill from `.agents/skills/` only when the user explicitly
asks.

## Modes

These intensity names exist in the `caveman` skill. They are not slash
commands in this repository.

| Mode | How to request | What change |
|------|----------------|-------------|
| **Lite** | Ask for caveman lite | Drop filler. Keep sentence structure. |
| **Full** | Ask for caveman mode | Drop articles, filler, pleasantries, hedging. Fragments OK. Default. |
| **Ultra** | Ask for caveman ultra | Extreme compression. Bare fragments. Tables over prose. |
| **Wenyan-Lite** | Ask for wenyan-lite | Classical Chinese style, light compression. |
| **Wenyan-Full** | Ask for wenyan | Full 文言文. Maximum classical terseness. |
| **Wenyan-Ultra** | Ask for wenyan-ultra | Extreme. Ancient scholar on a budget. |

Mode lasts until the user stops it or the session ends.

## Skills

| Skill | How to request | What it does |
|-------|----------------|--------------|
| **caveman-commit** | Ask for a caveman commit message | Terse commit messages. Conventional Commits. ≤50 char subject. |
| **caveman-review** | Ask for caveman review | One-line review comments. Formal reviews stay in full language. |
| **caveman-compress** | Ask to compress a named memory file | Compress eligible `.md` memory files. Do not compress specifications or evidence. |
| **caveman-help** | Ask for caveman help | This card. |

## Deactivate

Say "stop caveman" or "normal mode". Resume only when the user explicitly asks again.

## Language

Keep user's language by default. User write Portuguese → reply Portuguese caveman. Compress the style, not the language. Technical terms, code, commands, commit types, and exact error strings stay verbatim unless user ask for translation.

## Configure Default Mode

Default mode = `full` inside the `caveman` skill after explicit opt-in.
This repository does not auto-activate Caveman on session start.

**Environment variable** (highest priority):
```bash
export CAVEMAN_DEFAULT_MODE=ultra
```

**Config file** (`~/.config/caveman/config.json`):
```json
{ "defaultMode": "lite" }
```

Set `"off"` to disable auto-activation if a different environment uses
it. In this repository, activation still requires an explicit user
request.

Resolution: env var > config file > `full`.

## More

Full docs: https://github.com/JuliusBrussee/caveman
