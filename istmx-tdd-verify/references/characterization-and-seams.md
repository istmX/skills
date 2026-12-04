# Characterization Tests & Legacy Seams (`@istmx/skills`)

Never refactor or optimize untested legacy code ("cover and modify, never edit and pray").

## 1. The Legacy Change Algorithm
1. Identify change points.
2. Find test points (where behavior can be observed).
3. Break external dependencies using **Seams** (without changing behavior).
4. Write **Characterization Tests** to pin existing behavior as-is (even quirks or bugs—log bugs separately instead of silently fixing them mid-refactor).
5. Make your change and refactor under green tests.

## 2. Finding & Using Seams
A **seam** is a place where you can alter behavior without editing the file under test:
- **Object Seam**: Inject a repository/clock/gateway interface via constructor or function parameter instead of instantiating `new PostgresClient()` inline.
- **Sprout Function / Class**: When adding new behavior to a tangled 300-line legacy function, write the new logic in a clean, unit-tested standalone function and call it from the legacy site.
- **Wrap Function**: Rename the legacy function and wrap it with pre/post behavior tested independently.

## 3. Characterization Test Rules
- Run the code against known inputs and assert the **observed** output with literal values.
- Use in-memory fakes or ephemeral test containers—never hit production APIs or shared staging DBs.
- Keep structure-only refactoring commits separate from behavior-change commits.
