---
name: ponytail-review
description: Explicit-only read-only review of a proposed or implemented RAG change for unnecessary abstraction, duplication and YAGNI violations. Invoke only when the user asks for a complexity or Ponytail review. Do not auto-run during ordinary OpenSpec apply.
---

# Simplicity check

Work read-only. Follow `docs/qa/openspec-execution.md` constrained execution; helpers inherit it. Read the approved OpenSpec change, touched flow and its callers. Ask which acceptance criterion each addition serves, what existing code can be reused, and where complexity would move if a layer disappeared. Prefer the smallest readable change that satisfies the full contract. Report concrete findings with file and line, evidence, effect and suggested simplification. Report no finding when the added complexity serves a requirement. Do not create a plan, branch, PR or task list. Do not publish, approve, or mark OpenSpec tasks complete.

Preserve RBAC, tenant and workspace isolation, pre-retrieval permission filtering, provider policy and residency, audit semantics, failure handling, accessibility, approved module boundaries and deterministic tests. Keep this check inside the existing plan or review.
