# AGENTS.md

## Project Overview

AI Knowledge Assistant for FinTech Engineering Teams — a multi-tenant,
permission-aware RAG platform: ingest technical/operational/compliance
documents, answer questions with grounded, cited responses.

Internal decision-support tool only. It does not make financial, credit,
AML/KYC, employment, or compliance decisions.

**Repository state:** Foundation implementation is underway. Specs in `docs/` and contracts in `openapi/` govern implementation.

## Sources of Truth (precedence on conflict)

1. `docs/BRD.md` — business scope and hard requirements
2. `docs/NFR.md` — measurable quality and cost constraints
3. `docs/adr/` — accepted architecture decisions (ADR-001..018; ADR-019 is proposed)
4. `docs/Solution_Architecture.md` — runtime topology, sequences, cross-cutting concerns
5. `docs/Module_Boundaries.md` + `docs/Shared_Abstractions.md` — module map and shared contracts
6. `docs/Database_Schema.md` — canonical data model (DDL-level)
7. `docs/API_Contracts.md` + `openapi/*.yaml` — HTTP/SSE contract surface
8. `docs/Communication_Patterns.md` — sync/async interaction rules
9. `docs/prd/*.md` — feature requirements
10. `docs/Design_System.md` — frontend UI/UX conventions and MVP component/tokens contract (style-layer; subordinate to requirement docs above)
11. `docs/Architecture_Options.md` — historical analysis only, not authority

When documents conflict, report the conflict. Do not silently choose one.
When this file conflicts with `docs/`, `docs/` wins — report the drift.

## Skills (migrated sections — resolve before acting)

The following AGENTS.md sections moved to skills in `.agents/skills/`.
Load the matching skill before working in its area; each active skill
prints 🤖 in the response.

| Topic (former section) | Skill | Load when |
|---|---|---|
| Technology Stack (MVP, per ADRs) | `rag-tech-stack` | choosing libraries/infra, build or deployment config, MVP-exclusion questions |
| Module Map + Non-Negotiable Invariants | `rag-architecture` | writing/reviewing backend code, module/package placement, search, policy, audit, AI provider, tenant data |
| API Conventions | `rag-api-conventions` | endpoint or `openapi/*.yaml` changes, error/pagination/idempotency design |
| Verification + Workflow for Non-Trivial Changes | `rag-change-workflow` | changes touching security, schema, RAG behavior, architecture, or >3 files; verifying doc/OpenAPI changes |

## Engineering workflow

- Grok Build is the sole required execution harness. Codex compatibility is not a project requirement.
- Start and finish change work with the OpenSpec skills in `.cursor/skills/openspec-*`. OpenSpec alone owns proposals, change specifications, implementation plans and tasks, synchronization, completion and archival. Follow `docs/qa/openspec-execution.md` and the slice runbook. No third-party skill may replace or silently edit those artifacts.
- Supporting techniques live in `.agents/skills/`: use `rag-discovery` before scope changes; during an approved OpenSpec apply task use `rag-tdd`, `rag-debug` or `rag-verify` when their procedures help; use `rag-review` for independent read-only checks. Invoke `ponytail-review` only when a complexity review is explicitly requested. They do not select tasks, create another plan, sign off their own work, or check off tasks without the applicable evidence.
- Use `.cursor/skills/` and `.cursor/agents/` for language, TDD patterns (`tdd-workflow` as supporting patterns under `rag-tdd`), and the project reviewer (`rag-code-reviewer`). Load shared project skills from `.agents/skills/` per the table above. Java, Python tooling, and React/TypeScript guidance remain in `.cursor/skills/` and `.cursor/rules/`.
- CI and the verification manifest own executable gate results. No third-party hook may automatically create specifications, branches or PRs. Human approval is required for architecture exceptions, merges and deployments. Update `docs/current-state.md` after repository changes. Caveman and companions are explicit-only and must not compress formal reviews, verification reports, verification evidence, source code, commands, error reports, security findings, audit evidence, or specifications. Preserve complete commands, evidence, findings and formal deliverables. Constrained investigation, evidence classes, and no-install tool rules live in `docs/qa/openspec-execution.md`.

## Rule Layers (precedence)

Three layers, most authoritative first:

1. `docs/` + `openapi/` — canonical source of truth. On any conflict, docs win.
2. `.claude/rules/` — architecture invariants scoped per module (`paths:` frontmatter). See `.claude/rules/README.md` for the file index. These are intentional shared content for Grok Build reviewers and implementers, not a Codex tree. The Agents Window does not auto-attach `paths:`; read the matching file when touching that module.
3. `.cursor/rules/` — language/style conventions, authoritative for style only:
   - `.cursor/rules/java/` — coding style, patterns, security, testing
   - `.cursor/rules/react/` + `.cursor/rules/typescript/` — frontend
   - `.cursor/rules/python/` — tooling scripts
   - `.cursor/rules/common/` — cross-cutting workflow, review, security

Do not restate rules from these layers here or in code comments.
Tool note: Grok Build Agents Window loads `.cursor/skills/` and
`.agents/skills/` on demand. Slash commands live in `.cursor/commands/`.
Project hooks run only when registered in `.cursor/hooks.json`. Nested
`.cursor/rules/*.md` files are style guidance; read a relevant rule file
when needed. Trusted loop commands:
`docs/qa/verification-manifest.json` + `.github/workflows/ci.yml`.
Canonical OpenSpec execution overlay: `docs/qa/openspec-execution.md`.

## Protected Rules

- Never expose data across tenants or workspaces.
- Never bypass pre-retrieval permission filtering.
- Never bypass AI-provider residency/policy validation.
- Never place secrets in source, logs, prompts, or test fixtures.
- Never alter BRD/NFR requirements as part of an implementation task.
- Never introduce MVP-excluded infrastructure without an accepted ADR.
- Never claim successful verification without running the stated checks.

## Domain Terminology

Glossary: see `docs/BA_Analysis.md` + `docs/Database_Schema.md`. Key terms:
chunk, embedding profile, AllowedFilterSet, fail-closed, hybrid search (RRF),
golden question, four-eyes approval, soft delete (7-day grace), classification
tiers (`standard`/`restricted`/`strict`).
