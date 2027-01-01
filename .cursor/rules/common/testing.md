# Testing Requirements

## Minimum Test Coverage (NFR §7.2 — docs win)

Canonical thresholds: `docs/qa/coverage-policy.md` + `docs/NFR.md` §7.2.

- Backend aggregate MVP: **≥ 70%** line (production launch ≥ 80%)
- Critical modules (`policy`, `audit`, `search`, retention): **≥ 90%**
- Frontend: shared components ≥ 60%, state/services ≥ 80% (MVP)

Do **not** invent an 80% backend MVP floor — that conflicts with NFR.

Test Types (ALL required):
1. **Unit Tests** - Individual functions, utilities, components
2. **Integration Tests** - API endpoints, database operations
3. **E2E Tests** - Critical user flows (framework chosen per language)

## Test-Driven Development

MANDATORY workflow:
1. Write test first (RED)
2. Run test - it should FAIL
3. Write minimal implementation (GREEN)
4. Run test - it should PASS
5. Refactor (IMPROVE)
6. Verify coverage against `docs/qa/coverage-policy.md`

## Troubleshooting Test Failures

1. Use `rag-debug` for a reproducible failure
2. Check test isolation
3. Verify mocks are correct
4. Fix implementation, not tests (unless tests are wrong)

## Agent Support

- `rag-tdd` — use for the selected OpenSpec task; write tests first

## Test Structure (AAA Pattern)

Prefer Arrange-Act-Assert structure for tests:

```typescript
test('calculates similarity correctly', () => {
  // Arrange
  const vector1 = [1, 0, 0]
  const vector2 = [0, 1, 0]

  // Act
  const similarity = calculateCosineSimilarity(vector1, vector2)

  // Assert
  expect(similarity).toBe(0)
})
```

### Test Naming

Use descriptive names that explain the behavior under test:

```typescript
test('returns empty array when no markets match query', () => {})
test('throws error when API key is missing', () => {})
test('falls back to substring search when Redis is unavailable', () => {})
```
