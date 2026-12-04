# `@istmx/skills`

**Modular backend, architecture, systems, and engineering workflow skills for AI coding agents.**

Website: **[https://skills.istmx.xyz](https://skills.istmx.xyz)**

Every skill in `@istmx/skills` is self-contained and installs directly into `.agents/skills/` (project-local `./.agents/skills/` or global `~/.agents/skills/`), so it works everywhere across modern AI coding agents without vendor lock-in.

---

## Install Any Skill Individually

There is no monolithic `init` dump. Install only the exact skill you need:

```bash
# Prompts for Project (./.agents/skills/) or Global (~/.agents/skills/)
npx @istmx/skills <skill-name>

# Install directly to current project
npx @istmx/skills <skill-name> --project

# Install globally for all projects
npx @istmx/skills <skill-name> --global

# List all available skills and commands
npx @istmx/skills --list
```

---

## Core Engineering Skills (`istmx-*`)

### Architecture, Planning & Multi-Agent Orchestration
| Skill | Install Command | What It Does |
|---|---|---|
| `istmx-architecture` | `npx @istmx/skills istmx-architecture` | Inspects or scaffolds root `project-overview.md`, `architecture.md`, and **non-destructive `AGENTS.md`** (preserves Expo/Next.js framework instructions via markers) |
| `istmx-brainstorming` | `npx @istmx/skills istmx-brainstorming` | Socratic intent discovery, approach trade-offs, design doc gate, and builder verification |
| `istmx-planning` | `npx @istmx/skills istmx-planning` | Bite-sized implementation plans, task execution loop, and progress ledgers |
| `istmx-multi-agent` | `npx @istmx/skills istmx-multi-agent` | Subagent-driven development, parallel dispatch, worktree isolation, scope locks, and dual review |
| `istmx-diagnose-agent` | `npx @istmx/skills istmx-diagnose-agent` | Forensic agent session diagnostics, stumbles, repeated work, and token/cost analysis |
| `istmx-harness-audit` | `npx @istmx/skills istmx-harness-audit` | AI agent harness audit across 6 Software Factory Stations and L0–L5 Autonomy Ladder |

### Code Quality, Testing & Review
| Skill | Install Command | What It Does |
|---|---|---|
| `istmx-clean-code` | `npx @istmx/skills istmx-clean-code` | Clean code naming, focused functions, error handling, code smells, and Kent Beck simple design |
| `istmx-refactoring` | `npx @istmx/skills istmx-refactoring` | Safe green-to-green refactoring, smell catalog, simplifying conditionals, and parallel change |
| `istmx-legacy-code` | `npx @istmx/skills istmx-legacy-code` | Legacy change algorithm, object/sprout/wrap seams, characterization tests, and dependency breaking |
| `istmx-pragmatic-eng` | `npx @istmx/skills istmx-pragmatic-eng` | Orthogonality, tracer bullets, Design by Contract, reversibility, and estimation |
| `istmx-tdd-verify` | `npx @istmx/skills istmx-tdd-verify` | Iron-Law TDD, systematic root-cause debugging, 3-fix breaker, and fresh verification gate |
| `istmx-code-review` | `npx @istmx/skills istmx-code-review` | SHA-bounded code review, technical pushback, ADRs, design docs, and `review_checklist.py` |

### Backend, Systems, Data, Security & Ops
| Skill | Install Command | What It Does |
|---|---|---|
| `istmx-backend-patterns` | `npx @istmx/skills istmx-backend-patterns` | Scaling thresholds, DB/API/distributed patterns, failure recovery, `analyze_schema.py`, and `capacity_calculator.py` |
| `istmx-system-design` | `npx @istmx/skills istmx-system-design` | 4-step system design, capacity/estimation math, building blocks, DB scaling, and worked examples |
| `istmx-ddia-systems` | `npx @istmx/skills istmx-ddia-systems` | Data models, storage engines, replication, partitioning, transactions, batch/stream, and chaos engineering |
| `istmx-ddd` | `npx @istmx/skills istmx-ddd` | Domain-Driven Design: ubiquitous language, bounded contexts, aggregates, domain events, and strategic design |
| `istmx-postgres-design` | `npx @istmx/skills istmx-postgres-design` | PostgreSQL table design, indexing, partitioning, and SQL optimization patterns |
| `istmx-security-audit` | `npx @istmx/skills istmx-security-audit` | Auth/session hardening, vulnerability patterns, compliance, security headers, and secret/auth scan scripts |
| `istmx-devops` | `npx @istmx/skills istmx-devops` | CI/CD pipelines, Docker, Kubernetes, rollbacks, observability, incident triage, and deployment risk scripts |
| `istmx-ml-engineering` | `npx @istmx/skills istmx-ml-engineering` | Classical ML, dataset triage, RAG, fine-tuning, evals, and GPU memory estimation scripts |
| `istmx-tech-docs` | `npx @istmx/skills istmx-tech-docs` | Developer documentation, API references, procedures, release notes, and doc audit checklists |
| `istmx-team-topologies` | `npx @istmx/skills istmx-team-topologies` | Conway's law, 4 team types, interaction modes, cognitive load, and fracture planes |

---

## Workflow Skills (`istm-workflow`)

Install any day-to-day workflow skill individually:

```bash
npx @istmx/skills istm-craft
npx @istmx/skills istm-develop
npx @istmx/skills istm-debug
npx @istmx/skills istm-audit
npx @istmx/skills istm-check
npx @istmx/skills istm-cso
npx @istmx/skills istm-test
npx @istmx/skills istm-qa
npx @istmx/skills istm-review
npx @istmx/skills istm-eng-review
npx @istmx/skills istm-scope
npx @istmx/skills istm-autoplan
npx @istmx/skills istm-debt
npx @istmx/skills istm-gain
npx @istmx/skills istm-health
npx @istmx/skills istm-document
npx @istmx/skills istm-design-review
npx @istmx/skills istm-sync
npx @istmx/skills istm-release
npx @istmx/skills istm-ship
```

---

## Root Architecture Truth (`istmx-architecture`)

Instead of hidden context folders, `istmx-architecture` manages three root-level files in your repository:
- `project-overview.md` — product vision, domain entities, and core journeys
- `architecture.md` — tech stack, module boundaries, schemas, and active flows
- `AGENTS.md` — operational rules wrapped in `<!-- istmx-architecture:start -->` and `<!-- istmx-architecture:end -->` so existing framework instructions (e.g., Expo, Next.js) are never overwritten.

---

## Links
- **Website**: [https://skills.istmx.xyz](https://skills.istmx.xyz)
- **Repository**: [https://github.com/istmX/skills](https://github.com/istmX/skills)
- **License**: MIT
