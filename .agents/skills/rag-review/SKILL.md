---
name: rag-review
description: Independently review a RAG change read-only against its approved OpenSpec artifacts, canonical contracts and actual verification evidence.
---

# Independent review

Work in a fresh, read-only context separate from the implementer.
Follow `docs/qa/openspec-execution.md` (Constrained execution). Every
helper inherits the same read-only, no-install, and no-publish rules.
Use an isolated copy only when the request explicitly permits it.

Read the original OpenSpec specification and tasks, applicable BRD/NFR/ADRs, changed code and recorded command results. Review a named diff at a known base and head. Check acceptance coverage, module dependencies, tenant/workspace isolation, deny precedence, permission-filtered retrieval, provider policy and residency, audit semantics, migrations, API/SSE compatibility and sensitive data handling where affected. Invoke `ponytail-review` explicitly only when a focused complexity assessment would help. Do not auto-run Ponytail or Caveman. Formal findings stay in full language.

Return findings in severity order with file and line, confirmed defect versus risk or question, consequence, recommended fix, missing tests and verification gaps. Label evidence as fresh, historical, static, skipped, BLOCKED, or NOT RUN. Give the implementer the findings in the review response. Do not edit files, create review artifacts, publish GitHub comments, run `gh pr review`, submit approvals, invoke `/pr`, create branches, change pull-request state, mark OpenSpec tasks `[x]`, or sign off implementation work. Recheck material fixes against the original findings. Author self-review and CodeRabbit are advisory. If no separate checker is available, mark independent review pending. Human approval remains separate. The implementer does not accept their own remediation.
