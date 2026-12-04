---
name: istmx-architecture
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Use when initializing project architecture, documenting an existing codebase (--codebase), auditing module boundaries, or syncing root architecture docs. Creates or updates root project-overview.md, architecture.md, and non-destructively injects architectural rules into AGENTS.md without overwriting framework instructions."
---

<!-- @istmx/skills | istmx-architecture -->

# ISTMX Architecture — Root Truth & Boundary Architect

A disciplined, non-destructive software architecture skill for `@istmx/skills`. It evaluates a project prompt or reverse-engineers an existing codebase to maintain three root-level architectural truth files: `project-overview.md`, `architecture.md`, and `AGENTS.md`.

## Core Principle

**Architecture is the contract that keeps every future change predictable.** When AI agents lack an explicit map of module boundaries, data ownership, and conventions, every new feature leaks database queries into route handlers and creates circular dependencies. `istmx-architecture` locks in real codebase truth at the repository root—without overwriting framework-provided `AGENTS.md` files (such as Expo or Next.js).

## File Map (What Each File Contains & When to Read It)

| File | Purpose | When to Read |
|---|---|---|
| `templates/project-overview.md` | Skeleton for product vision, domain entities, and user/system journeys | Before writing root `project-overview.md` |
| `templates/architecture.md` | Skeleton for tech stack, module boundaries, data models, auth, and flows | Before writing root `architecture.md` |
| `templates/agents.md` | Operational engineering rules & conventions block for root `AGENTS.md` | Before creating or updating root `AGENTS.md` |
| `references/boundary-audits.md` | Mechanical `rg` import-direction audits, Composition Root rules, and 4 pre-coding questions | When auditing boundaries or designing new modules |
| `references/reverse-engineering.md` | Step-by-step manifest, schema, route, and convention ingestion for existing repos | During Track 2 (`--codebase` / brownfield) |

---

## Non-Destructive `AGENTS.md` Rule (Framework-Safe)

Modern frameworks (Expo, Next.js, etc.) ship with their own `AGENTS.md` containing framework-specific instructions.
- **NEVER overwrite or delete** existing content in `AGENTS.md` (or `agents.md`).
- **If `AGENTS.md` exists**: Preserve all existing lines and inject or update only the marker-delimited block at the bottom:
  ```markdown
  <!-- istmx-architecture:start -->
  ...hydrated architectural rules from templates/agents.md...
  <!-- istmx-architecture:end -->
  ```
- **If `AGENTS.md` does not exist**: Create `AGENTS.md` at the repository root using `templates/agents.md` wrapped inside `<!-- istmx-architecture:start -->` and `<!-- istmx-architecture:end -->`.

---

## Architectural Decision Rules

1. **Inward Dependency Rule**: Domain entities and use cases must never import ORMs (`prisma`, `drizzle-orm`, `mongoose`), HTTP frameworks (`express`, `next`, `fastify`, `hono`), or external SDKs. Define port interfaces in the core and implement adapters at the outer edge.
2. **Composition Root at the Edge**: Keep DI containers, factories, and service wiring at the application entry point (`main` / app bootstrap). Inner layers and transport handlers must never import the container. Swapping an in-memory fake for a real adapter must touch **only** the Composition Root.
3. **Deep Modules Over Shallow Bloat**: Default to a modular monolith unless team size (`> 20–50` engineers) or measured load justifies service extraction. Prefer deep modules (simple interface hiding real complexity) over swarms of pass-through wrapper classes.
4. **Stack-Idiomatic Structure**: Respect native framework layouts (`app/`, `src/`, `pages/`) without forcing artificial folder nesting.
5. **Live Stack Verification**: When scaffolding unfamiliar or bleeding-edge stack versions, verify current directory conventions and config filenames via official docs before generating blueprints.
6. **External-Authority Policy Rule**: Never duplicate external-authority business rules (payment quotas, third-party auth expiry, provider pricing) inside domain entities—return decisions from port interfaces and simulate them in fake adapters.

---

## Execution Workflow

### Step 1: Pre-Flight Signal Detection
Inspect the repository root before taking any action:
1. **Flags**: Check if `--codebase` was passed (`CODEBASE_FLAG`).
2. **Root Truth Files**: Check if `project-overview.md`, `architecture.md`, and `AGENTS.md` (or `agents.md`) exist at the repo root.
3. **Source Files**: Check for existing code (`.ts`, `.tsx`, `.js`, `.py`, `.go`, `.rs`, `package.json`, `pyproject.toml`, `go.mod`).

| Condition | Execution Track |
|---|---|
| `CODEBASE_FLAG` is present | **Track 2: Brownfield Reverse-Engineering** |
| All 3 root files exist (`project-overview.md`, `architecture.md`, `AGENTS.md`) | **Track 3: Gap-Fill & Drift Sync** |
| No root files and no source code (raw prompt) | **Track 1: Greenfield Discovery** |
| Missing root files, but source code exists | **Phase 0: Ask (`Reverse-Engineer` vs. `Start Fresh`)** |

### Step 2: Execute Selected Track

#### Track 1 — Greenfield Discovery (New Project)
1. **Discovery Gate**: Classify the domain (transactional SaaS, API service, real-time system, CLI, data pipeline).
2. **Targeted Interview**: Ask concise multiple-choice questions only for load-bearing unknowns (Runtime/Framework, Database/ORM, Auth strategy, Hosting). Scale questions to project scope; apply stable defaults if the user has no preference.
3. **Hydrate Root Files**: Read `istmx-architecture/templates/{project-overview.md,architecture.md,agents.md}` sequentially and replace `{variables}` with concrete decisions. Write `project-overview.md`, `architecture.md`, and marker-wrapped `AGENTS.md` at the repo root.

#### Track 2 — Brownfield Reverse-Engineering (`--codebase`)
- **Zero Interrogation**: Never ask what framework, ORM, or database to use if the repo already contains them.
- Follow `istmx-architecture/references/reverse-engineering.md` to ingest manifests, live schemas, routes, and conventions.
- Create missing root files (`project-overview.md`, `architecture.md`) and non-destructively update `AGENTS.md` inside markers.
- **Non-Destructive Guarantee**: Never refactor, rename, or delete existing working application code during documentation.

#### Track 3 — Gap-Fill & Drift Sync
- Read existing root `project-overview.md`, `architecture.md`, and `AGENTS.md`.
- Compare documented routes, schemas, and dependencies against the live codebase. Update only what changed without wiping unrelated context.

---

## Self-Verification Protocol

Before completing any architecture run:
1. Confirm `project-overview.md`, `architecture.md`, and `AGENTS.md` exist at the **repository root** (and no `.istm-context/` directory was created).
2. Confirm any pre-existing framework instructions in `AGENTS.md` are 100% intact above/outside the `<!-- istmx-architecture:start -->` block.
3. Run the mechanical `rg` boundary checks from `istmx-architecture/references/boundary-audits.md` if source code exists, and report any `file:line` violations.

## Quick Diagnostic

| Symptom | Root Cause | Fix |
|---|---|---|
| Framework `AGENTS.md` rules lost | Overwrote `AGENTS.md` instead of using markers | Restore framework section and wrap custom rules in `<!-- istmx-architecture:start/end -->` |
| Domain imports Prisma/Express | Missing port interface between core and adapter | Define port interface in `domain/` or `use-cases/`, move ORM/HTTP code to `adapters/` |
| Architecture doc lists dead routes | Drift between docs and code | Run Track 3 Gap-Fill & Drift Sync against live routes and schemas |

## Included References, Templates & Scripts (`@istmx/skills`)

Read and use these bundled files directly when executing this skill:
- `references/clean-architecture-full.md`
- `references/comments-as-design.md`
- `references/complexity-symptoms.md`
- `references/deep-modules.md`
- `references/general-vs-special.md`
- `references/information-hiding.md`
- `references/software-design-philosophy.md`
- `references/strategic-programming.md`
