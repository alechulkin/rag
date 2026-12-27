## 1. OpenSpec baseline

- [x] 1.1 Record the existing OpenSpec skills, active changes, plugin and hook inventory, and CI gate baseline without altering `foundation-slice`.

## 2. Focused skill migration

- [x] 2.1 Keep the Pocock discovery adaptation and replace the broad Superpowers wrapper with independent TDD, debugging and verification skills.
- [x] 2.2 Make Ponytail review explicit and read-only; keep independent review separate from implementation.

## 3. Routing and provenance

- [x] 3.1 Update `AGENTS.md` and the existing change workflow skill so OpenSpec owns planning and task state and build guidance reflects the actual repository.
- [x] 3.2 Record upstream attribution, exclusions, validation commands and rollback instructions; update `docs/current-state.md`.
- [x] 3.3 Add tooling spec `docs/specs/tooling_Codex_Harness_Migration_Spec.md`: OpenSpec validate evidence path plus review against `docs/` with conflicts reported (C1–C6), not silently patched.

## 4. Compatibility validation

- [x] 4.1 Run skill validation, strict OpenSpec validation and applicable docs/verification checks; record actual outcomes.
- [ ] 4.2 Exercise the new feature, debugging, completion, complexity review, OpenSpec apply and security-sensitive scenarios in a fresh Codex session; inspect active plugins/hooks and record outcomes before Cursor cleanup.
