# caveman-stats

Real session token receipts. No AI estimation.

## What it does

Reads the current Claude Code session log directly and reports actual input/output token usage plus estimated savings versus a non-caveman baseline. Numbers come from the JSONL session log on disk — the model itself does not compute or estimate them.

Upstream injects output via `caveman-mode-tracker`. That hook is **not**
registered in this repository's `.cursor/hooks.json`, and there is no
`/caveman-stats` command. Treat stats as unavailable (NOT RUN) unless a
human registers the hook. Do not invent counts. Do not write suffix files
during read-only sessions.

## How to invoke

This repository has no `/caveman-stats` command and no registered hook.
If the user asks anyway, report NOT RUN.

## Example output

```
Session: 47 turns
Input:   12,304 tokens
Output:   3,891 tokens (caveman)
Baseline: 11,247 tokens (estimated without caveman)
Saved:    7,356 tokens (~65%)
```

## See also

- [`SKILL.md`](./SKILL.md) — availability and NOT RUN behavior
- [Caveman skill](../caveman/SKILL.md)
