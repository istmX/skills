# Deep Modules & Clean Layer Boundaries (`@istmx/skills`)

## 1. Deep Modules vs. Shallow Bloat
- **Deep Module**: Simple interface, substantial implementation hidden inside (e.g., a `TokenBucketRateLimiter` with `consume(key)` hiding Redis Lua scripts, TTLs, and fallback behavior).
- **Shallow Module (Anti-Pattern)**: A `UserRepository` → `UserService` → `UserManager` → `UserHelper` chain where each layer just forwards the exact same arguments to the next.
- **Rule**: Never add a layer unless it enforces a real boundary (I/O isolation, transaction management, domain invariant, or protocol translation).

## 2. Information Hiding & Temporal Decomposition
- **Hide Design Decisions**: Do not leak DB column names, HTTP status codes, or third-party SDK types into domain logic.
- **Avoid Temporal Decomposition**: Don't structure modules strictly around execution order (`step1Parser`, `step2Validator`, `step3Writer`) if they all operate on the same data format—combine them where they share knowledge so format changes touch one place.

## 3. Transport vs. Use Case vs. Domain
1. **Transport / Controller (`routes/`, `controllers/`)**:
   - Parses HTTP/RPC/CLI input.
   - Validates shape with a schema (Zod/Pydantic).
   - Calls a single Use Case / Service function.
   - Maps domain result/error to HTTP status + JSON.
2. **Use Case / Application Service (`services/`, `use-cases/`)**:
   - Orchestrates repositories, transactions, and external ports.
   - Enforces application workflow rules.
   - Depends only on domain types and port interfaces.
3. **Domain (`domain/`)**:
   - Pure business rules, entities, value objects, and invariants.
   - Zero imports from Express, Next.js, Prisma, Drizzle, Mongoose, or Axios.

## 4. Error Handling Rules
- **Never return `null` or `undefined` to mean "error"** when a caller might forget to check it—throw/return a typed `DomainError` or discriminated union `{ ok: true, value } | { ok: false, error }`.
- **Never swallow errors**: Empty `catch (e) {}` blocks are forbidden. Either handle/recover, wrap with context and rethrow, or return a typed failure.
- **Sanitize at the Edge**: Log full internal error details + correlation ID on the server; return safe, structured error codes to external clients.
