---
name: caveman-stats
description: >
  Show real token usage and estimated savings for the current session.
  Reads directly from the Claude Code session log — no AI estimation.
  Use only when the user explicitly asks for caveman stats or /caveman-stats.
  Do not auto-trigger.
---

This upstream skill expects `hooks/caveman-stats.js` via `hooks/caveman-mode-tracker.js`.
Those hooks are **not** registered in this repository's `.cursor/hooks.json`,
and there is no `/caveman-stats` command under `.cursor/commands/`. If the
user asks for stats anyway, report the hook as unavailable (NOT RUN). Do not
install or register the hook. Do not invent token counts.
