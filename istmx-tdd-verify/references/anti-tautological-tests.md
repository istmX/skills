# Anti-Tautological Test Standards (`@istmx/skills`)

A test suite that always passes regardless of bugs is worse than no tests.

## Banned Test Patterns
1. **Mirror Assertions**:
   - *Bad*: `expect(calcTotal(items)).toBe(items.reduce((a, b) => a + b.price, 0))` (recomputing expected value with the same logic).
   - *Good*: `expect(calcTotal([{ price: 150 }, { price: 250 }])).toBe(400)` (hand-derived literal).
2. **Mock-Echo Tests**:
   - *Bad*: Mocking a service, calling a wrapper, and only asserting `expect(mockFn).toHaveBeenCalledWith(input)` while ignoring output, errors, or state.
   - *Good*: Use an in-memory adapter or real boundary and assert observable outputs/state transitions.
3. **Always-True / Placeholder Assertions**:
   - Ban `expect(true).toBe(true)`, empty test bodies, `.only()`, and silent `.skip()`.
4. **Test-Only Methods in Production Code**:
   - Never add `resetForTests()` or `bypassAuthInTest` flags to production classes. Isolate state in test setup or adapters.

## Pre-Completion Verification Checklist
- [ ] Every new behavior had a failing test observed first.
- [ ] Full relevant test suite, typechecker, and linter ran **after the final edit** in this turn.
- [ ] Exit code `0` and actual pass/fail counts observed directly.
- [ ] `git diff` inspected for leftover debug logs, `.only()`, or unintended edits.
