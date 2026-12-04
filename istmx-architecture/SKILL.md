---
name: istmx-architecture
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Use when initializing project architecture, documenting an existing codebase (--codebase), auditing module boundaries, or syncing root architecture docs. Runs a one-by-one Grill-Me discovery interview (with Recommended + AI-decides options), then creates or updates root project-overview.md, architecture.md, uppercase AGENTS.md (non-destructively), and progress.md."
---

<!-- @istmx/skills | istmx-architecture -->

# ISTMX Architecture — Root Truth, Grill-Me Discovery & Boundary Architect

A disciplined, non-destructive software architecture skill for `@istmx/skills`. When invoked, it first checks the repository root for existing truth files, runs a thorough **one-question-at-a-time Grill-Me interview** (until every architectural and product detail is clear), and hydrates four root-level files:
1. `project-overview.md`
2. `architecture.md`
3. `AGENTS.md` (**strictly uppercase `AGENTS.md`**, never lowercase `agents.md`)
4. `progress.md` (automatically created and updated at the root to log decisions, phases, and progress)

## Core Principle

**Never guess requirements and never overwrite framework instructions.** Before writing a single architectural decision on a new project, interrogate every branch of the design tree one question at a time—always offering a `(Recommended)` option and an `AI decides` option. Then lock the verified truth into root-level files and track everything in `progress.md`.

## Package File Map (`@istmx/skills`)

| File | Purpose | When to Read |
|---|---|---|
| `templates/project-overview.md` | Skeleton for product vision, audience, domain entities, and core journeys | Before writing root `project-overview.md` |
| `templates/architecture.md` | Skeleton for tech stack, module boundaries, data models, auth, and flows | Before writing root `architecture.md` |
| `templates/AGENTS.md` | Operational engineering rules & conventions block for root `AGENTS.md` | Before creating or updating root `AGENTS.md` |
| `templates/progress.md` | Live execution progress, interview decisions, and root file status tracker | At the start and end of every architecture run |
| `references/boundary-audits.md` | Mechanical `rg` import-direction audits, Composition Root rules, and 4 pre-coding questions | When auditing boundaries or designing new modules |
| `references/reverse-engineering.md` | Step-by-step manifest, schema, route, and convention ingestion for existing repos | During Track 2 (`--codebase` / brownfield) |
| `references/clean-architecture-full.md` | Full Clean Architecture rules, dependency inversion, policy ownership, and review report format | When enforcing or reviewing strict layer separation |
| `references/software-design-philosophy.md` | Deep modules vs. shallow class bloat, information hiding, and complexity management | When designing module interfaces and boundaries |

---

## Non-Destructive `AGENTS.md` Rule (Strictly Uppercase)

- **Always use uppercase `AGENTS.md`** at the repository root. Never create lowercase `agents.md`.
- Frameworks such as Expo and Next.js ship with their own `AGENTS.md` containing framework-specific instructions. **NEVER overwrite or delete existing content.**
- **If `AGENTS.md` exists**: Preserve all existing lines and inject or update only the marker-delimited block at the bottom:
  ```markdown
  <!-- istmx-architecture:start -->
  ...hydrated architectural rules from templates/AGENTS.md...
  <!-- istmx-architecture:end -->
  ```
- **If `AGENTS.md` does not exist**: Create `AGENTS.md` at the repo root from `templates/AGENTS.md` wrapped inside `<!-- istmx-architecture:start -->` and `<!-- istmx-architecture:end -->`.

---

## Automatic Root `progress.md` Rule

Every time `istmx-architecture` runs:
1. Check if `progress.md` exists at the repository root.
2. If missing, create `progress.md` from `istmx-architecture/templates/progress.md`.
3. Log every interview decision, phase transition, created/updated root file, and next step into `progress.md` as work progresses so no context is ever lost across turns or compactions.

---

## Execution Workflow

### Step 1: Pre-Flight Root Scan (Run First)
Inspect the repository root before asking or writing anything:
1. Check flags: Was `--codebase` provided? (`CODEBASE_FLAG`)
2. Check root files: Look for `project-overview.md`, `architecture.md`, `AGENTS.md` (strictly uppercase), and `progress.md`.
3. Check source files: Look for existing code (`.ts`, `.tsx`, `.js`, `.py`, `.go`, `.rs`, `package.json`, `pyproject.toml`, `go.mod`).

| Condition | Execution Track |
|---|---|
| `CODEBASE_FLAG` is present | **Track 2: Brownfield Reverse-Engineering** |
| All root truth files exist (`project-overview.md`, `architecture.md`, `AGENTS.md`) | **Track 3: Gap-Fill & Drift Sync** |
| Missing root files & no source code (new project) | **Track 1: Grill-Me Discovery + Greenfield Hydration** |
| Missing root files, but source code exists | **Phase 0: Ask (`Reverse-Engineer from Codebase` vs. `Start Fresh`)** |

---

### Step 2: The Grill-Me Discovery Gate (Track 1 — New Projects)

Do **NOT** jump straight to writing templates on a new project. Walk down the decision tree **one question at a time** using `AskUserQuestion` (or numbered plain-text MCQ if unavailable) until you have complete clarity on every load-bearing decision.

**Mandatory Rules for Every Question**:
1. **Ask ONE question at a time** — never dump 5 questions in one wall of text.
2. **Always include a `(Recommended)` option** first, explaining *why* it fits.
3. **Always include an `AI decides (apply best default)` option** so the user can delegate any choice to you.
4. **Keep asking until satisfied** — do not stop early if audience, theme, stack, database, or auth is still ambiguous.

**Decision Tree Branches (Walk One-by-One)**:
1. **Project & Target Audience**: Who is this for, what core problem does it solve, and what is the primary user/system outcome?
2. **Product Theme & Tone**: What is the product's visual/UX or developer-experience theme and identity?
3. **Runtime & Framework**: Which backend/full-stack framework and language? (e.g., Next.js, Express/Fastify, FastAPI, Go)
4. **Database & ORM**: Which primary database and ORM/query builder? (e.g., PostgreSQL + Drizzle/Prisma, SQLite, MongoDB)
5. **Authentication & Security Model**: How do users/services authenticate? (e.g., JWT + rotating refresh, Auth.js, Clerk, API keys)
6. **Scale, Infra & Deployment**: Expected initial scale (MVP vs. high-throughput) and hosting target?

Once all branches are resolved:
- Read `istmx-architecture/templates/{project-overview.md,architecture.md,AGENTS.md,progress.md}`.
- Create/hydrate `project-overview.md`, `architecture.md`, `AGENTS.md` (marker-wrapped, uppercase), and `progress.md` at the **repository root**.

---

### Track 2: Brownfield Reverse-Engineering (Existing Codebase)
1. **Silent Code Ingestion**: Follow `istmx-architecture/references/reverse-engineering.md` to auto-detect runtime, framework, database, ORM, schemas, routes, and conventions directly from code.
2. **Minimal Targeted Questions**: Do NOT ask what stack or database to use if the repo already has them. Only ask `1–2` quick one-by-one questions (with `(Recommended)` + `AI decides`) if product goals, target audience, or missing architectural decisions cannot be inferred from the codebase.
3. **Root File Hydration**: Create missing `project-overview.md`, `architecture.md`, `AGENTS.md` (non-destructive marker injection), and `progress.md` at the repo root.
4. **Non-Destructive Guarantee**: Never refactor, rename, or delete existing working application code during documentation.

### Track 3: Gap-Fill & Drift Sync
Read existing root `project-overview.md`, `architecture.md`, `AGENTS.md`, and `progress.md`. Compare documented routes, schemas, and dependencies against the live codebase, update only what changed, and append the sync entry to `progress.md`.

---

## Core Architectural Standards (Enforced in `AGENTS.md` & `architecture.md`)
1. **Inward Dependency Rule**: Domain entities and use cases must never import ORMs, HTTP frameworks, or external SDKs. Define port interfaces in the core and implement adapters at the outer edge (`references/clean-architecture-full.md`).
2. **Composition Root at the Edge**: Keep DI wiring at the app entry point; swapping a fake for a real adapter must touch only the Composition Root (`references/boundary-audits.md`).
3. **Deep Modules Over Shallow Bloat**: Default to a modular monolith; prefer deep modules hiding real complexity over pass-through wrapper chains (`references/software-design-philosophy.md`).

---

## Self-Verification Protocol

Before finishing any architecture run:
1. Confirm `project-overview.md`, `architecture.md`, `AGENTS.md` (uppercase), and `progress.md` all exist at the **repository root** (and no `.istm-context/` or lowercase `agents.md` was created).
2. Confirm any pre-existing framework instructions in `AGENTS.md` are 100% intact outside `<!-- istmx-architecture:start/end -->`.
3. Confirm `progress.md` accurately logs all interview decisions, created/updated files, and next steps.
4. Run `rg` boundary checks from `istmx-architecture/references/boundary-audits.md` if source code exists.
