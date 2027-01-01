---
name: rag-discovery
description: Use for unresolved requirements, domain terminology, architecture trade-offs, or a requested engineering retrospective before updating an OpenSpec change.
---

# Discovery

Adapted from Matt Pocock's `grill-with-docs`, `domain-modeling`, `codebase-design`, `improve-codebase-architecture` and `retro` procedures. Follow `docs/qa/openspec-execution.md`. Discovery is investigation until the user explicitly asks to capture a decision into the existing OpenSpec change. Helpers inherit those constraints. Read the governing documents and affected code first. Ask the smallest decision-changing question and offer a recommended answer with its trade-off. Probe uncertain terms with concrete lifecycle, permissions and failure scenarios. Use the existing glossary in `docs/BA_Analysis.md` and `docs/Database_Schema.md`; do not create a competing glossary.

For a design question, examine callers, testability and dependency direction. Ask where complexity would go if a wrapper were removed. Keep accepted module boundaries. Report architecture candidates and their evidence without changing code. For a retrospective, use only available task and session evidence and prefer a missing executable check over a new instruction. Do not start a second implementation lifecycle.

Return decisions, affected acceptance criteria and unresolved conflicts to the existing OpenSpec change. Obtain approval for new scope or architectural exceptions. Use existing documentation and ADR governance for approved edits.
