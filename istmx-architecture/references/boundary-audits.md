# Mechanical Boundary & Import Audit Guide (`@istmx/skills`)

Never rely on folder names alone to assume clean layering. Run mechanical import checks against the live codebase.

## 1. Inward Dependency Checks
Run `rg` (ripgrep) across your core/domain and application/use-case directories to catch outward leaks:

- **Framework / HTTP / ORM imports inside domain or use cases**:
  ```bash
  rg -n "from ['\"](express|fastify|next|hono|prisma|@prisma|drizzle-orm|mongoose|typeorm|axios)['\"]" src/domain src/use-cases src/core
  ```
- **DI Container / Concrete Adapter imports inside core or presentation**:
  ```bash
  rg -n "(Impl\b|Container|createContainer|Module\.provide)" src/domain src/use-cases src/presentation
  ```
- **Fake / Mock adapters leaking outside test or DI wiring**:
  ```bash
  rg -n "(Fake[A-Z]|Mock[A-Z])" src/ --glob "!src/di/**" --glob "!src/**/*.test.*" --glob "!src/**/*.spec.*"
  ```

## 2. How to Report Violations
For every match, record:
1. **Location**: `file:line`
2. **Inner Module**: Which domain/use-case file leaked
3. **Outer Target**: Which framework/ORM/container it imported
4. **Fixing Boundary**: The port interface + adapter move required to invert the dependency

## 3. Pre-Coding Architecture Gate (4 Questions)
Before creating a new feature or service module, answer:
1. Which rules are **application-owned** vs. **external-authority** (e.g., payment gateway, auth provider quotas)? Never duplicate external policies inside domain entities.
2. Which **ports (interfaces)** does the inner layer need, and what exact DTOs cross them?
3. Where is the **Composition Root** (`main`, app bootstrap, DI factory) that wires concrete adapters? Swapping a fake for a real adapter must touch **only** the Composition Root.
4. Which **in-memory/fake adapters** are needed so use-case tests run without Docker or a live DB?
