# caveman-help

Quick-reference card. One shot, no mode change.

## What it does

Prints a cheat sheet of caveman modes and sibling skills. One-shot display — does not flip the active mode, write flag files, or persist anything. Use when the user asks for caveman help. This repository has no `/caveman` slash commands and no Caveman hook.

## How to invoke

Ask for caveman help, "what caveman commands", or "how do I use caveman".
There is no `/caveman-help` command in `.cursor/commands/`.

## Example output

```
Modes (skill names, not slash commands):
  caveman lite
  caveman
  caveman ultra
  caveman wenyan

Skills:
  caveman-commit
  caveman-review
  caveman-compress
  caveman-help

Deactivate:
  "stop caveman" or "normal mode"
```

## See also

- [`SKILL.md`](./SKILL.md) — full reference card
- [Caveman skill](../caveman/SKILL.md)
