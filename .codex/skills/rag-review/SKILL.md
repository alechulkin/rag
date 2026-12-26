---
name: rag-review
description: Independently review a RAG change read-only against its approved OpenSpec artifacts, canonical contracts and actual verification evidence.
---

# Independent review

Work in a fresh, read-only context separate from the implementer. Read the original OpenSpec specification and tasks, applicable BRD/NFR/ADRs, changed code and recorded command results. Review a named diff at a known base and head. Check acceptance coverage, module dependencies, tenant/workspace isolation, deny precedence, permission-filtered retrieval, provider policy and residency, audit semantics, migrations, API/SSE compatibility and sensitive data handling where affected. Invoke `ponytail-review` explicitly only when a focused complexity assessment would help.

Return findings in severity order with file and line, confirmed defect versus risk or question, consequence, recommended fix, missing tests and verification gaps. Give the implementer the findings for the existing remediation ledger. Recheck material fixes against the original findings. Author self-review and CodeRabbit are advisory. If no separate checker is available, mark independent review pending. Human approval remains separate.
