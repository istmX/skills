# Code Smells & Refactoring Catalog (`@istmx/skills`)

Use this catalog during implementation and code review to catch structural rot early and apply the exact refactoring.

---

## 1. Bloaters
| Smell | Symptom | Fix |
|---|---|---|
| **Long Method** | Function `> 40–50` lines or mixes abstraction levels | Extract cohesive helper functions; use early returns / guard clauses |
| **Large Class / Module** | File `> 250–300` lines owning unrelated responsibilities | Split along domain cohesive boundaries (not arbitrary 1-method classes) |
| **Primitive Obsession** | Raw `string`/`number` passed for `Email`, `Money`, `UserId` everywhere | Introduce Value Objects or branded types with boundary validation |
| **Long Parameter List** | `> 3–4` positional parameters | Group into a typed options/command DTO object |
| **Data Clumps** | Same 3+ fields (`currency`, `amount`, `tax`) passed together repeatedly | Extract a dedicated domain type/value object |

## 2. Change Preventers
| Smell | Symptom | Fix |
|---|---|---|
| **Divergent Change** | One module edited for 4 unrelated reasons (auth, billing, logging, SQL) | Separate responsibilities behind clear interfaces |
| **Shotgun Surgery** | One small requirement forces tiny edits across 10+ files | Consolidate related domain rules into one deep module |
| **Parallel Inheritance** | Adding a subclass in A forces adding a matching subclass in B | Replace with composition or strategy functions |

## 3. Couplers
| Smell | Symptom | Fix |
|---|---|---|
| **Feature Envy** | Function spends more time reading another object's fields than its own | Move the logic to the module/entity that owns the data |
| **Message Chains** | `a.getB().getC().getD().doThing()` | Hide delegation; expose a direct domain method |
| **Inappropriate Intimacy** | Modules reach into each other's internal DB/private state | Communicate via explicit ports and plain DTOs |

## 4. Dispensables
| Smell | Symptom | Fix |
|---|---|---|
| **Duplicate Code** | Same business rule or query filter copied across handlers | Extract one shared helper or domain policy |
| **Dead Code** | Unused exports, unreachable branches, commented-out blocks | Delete immediately (git remembers) |
| **Speculative Generality** | Abstract factories, unused config flags, "future-proof" hooks with 1 caller | Delete until a second real use case exists (YAGNI) |
| **"What" Comments** | `// increment counter` or `// get user by id` | Delete comment; rename symbol if intent isn't obvious |

## 5. OO Abusers
| Smell | Symptom | Fix |
|---|---|---|
| **Repeated Switch / `if-else` Chains** | Same `switch (type)` duplicated in 3+ places | Replace with a lookup map/table or polymorphism |
| **Temporary Field** | Fields on an object only populated in certain modes | Split into discriminated union states |
