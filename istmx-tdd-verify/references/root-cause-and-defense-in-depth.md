# Root-Cause Debugging & Defense-in-Depth (`@istmx/skills`)

**"No fixes without root-cause investigation first."**

## 1. Backward Call-Stack Tracing
When an invalid value or exception surfaces deep in a service:
1. Observe the exact failing symptom and stack frame.
2. Trace **upward** to the caller that passed the bad value.
3. Keep tracing until you find the **originating boundary** (API handler, queue consumer, config loader, or DB read) where the invalid state was created.
4. Fix the origin—never just add a `if (!x) return;` band-aid at the crash site.

## 2. 4-Layer Defense-in-Depth
1. **Entry Boundary**: Schema-validate external payloads (Zod/Pydantic) and reject malformed inputs immediately.
2. **Application / Use Case**: Enforce business preconditions and state transitions.
3. **Storage / Persistence**: Enforce DB constraints (`NOT NULL`, `CHECK`, `UNIQUE`, foreign keys).
4. **Observability**: Log structured context (`traceId`, `entityId`, `errorCode`) at failure boundaries.

## 3. Deterministic Async Testing (No Arbitrary Sleeps)
- Never use `sleep(500)` or `setTimeout(..., 1000)` to wait for async work in tests.
- Poll a concrete condition (`waitUntil(() => ...)` with timeout) or await an explicit event/promise.

## 4. The 3-Fix Circuit Breaker
If **3 consecutive fix attempts fail** on the same bug:
- **STOP** immediately.
- Do not attempt Fix #4.
- Re-examine architectural assumptions, list what each attempt proved false, and escalate to the user.
