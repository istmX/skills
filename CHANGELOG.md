# Changelog

All notable changes to `@istmx/skills` are documented in this file.

## [3.0.0] - 2026-12-04

### Breaking Changes
- **Removed UI / Design / Root Router Skills**: Removed `istm/`, `istm-design/`, `istm-animate/`, `istm-awwward-designer/`, and `istm-system-design/`.
- **Removed `.istm-context/` & All-in-One `init`**: Replaced `.istm-context/` with root-level `project-overview.md`, `architecture.md`, and non-destructive marker-based `AGENTS.md`. Replaced the monolithic installer with per-skill installation into `./.agents/skills/` (`--project`) or `~/.agents/skills/` (`--global`).

### Added
- **22 Full-Depth `istmx-*` Standalone Skills** with `references/`, `templates/`, and `scripts/`:
  - `istmx-architecture` — Root truth files, non-destructive `AGENTS.md` (Expo/Next.js safe), Clean Architecture & boundary audits
  - `istmx-brainstorming` — Socratic intent discovery, approach trade-offs & design doc gate
  - `istmx-planning` — Bite-sized implementation plans & task execution ledger
  - `istmx-multi-agent` — Subagent-driven development, parallel dispatch, git worktree isolation & dual review
  - `istmx-diagnose-agent` — Forensic agent session diagnostics & cost analysis
  - `istmx-harness-audit` — 6 Software Factory Stations & L0–L5 Autonomy Ladder audit
  - `istmx-clean-code` — Clean code disciplines, smell catalog & Kent Beck simple design
  - `istmx-refactoring` — Safe green-to-green refactoring & conditional simplification
  - `istmx-legacy-code` — Legacy change algorithm, seams & characterization tests
  - `istmx-pragmatic-eng` — Orthogonality, tracer bullets, Design by Contract & reversibility
  - `istmx-tdd-verify` — Iron-Law TDD, root-cause debugging, 3-fix breaker & fresh verification gate
  - `istmx-code-review` — SHA-bounded review, technical pushback, ADRs & `review_checklist.py`
  - `istmx-backend-patterns` — Scaling thresholds, DB/API patterns, failure analysis & capacity scripts
  - `istmx-system-design` — 4-step system design, capacity math & worked examples
  - `istmx-ddia-systems` — Data models, storage engines, replication, transactions & chaos engineering
  - `istmx-ddd` — Bounded contexts, aggregates, domain events & strategic design
  - `istmx-postgres-design` — PostgreSQL table design, indexing, partitioning & SQL optimization
  - `istmx-security-audit` — Auth/session hardening, vulnerability patterns, compliance & secret/auth scans
  - `istmx-devops` — CI/CD, Docker, Kubernetes, rollbacks, observability & deployment risk scripts
  - `istmx-ml-engineering` — ML pipelines, dataset triage, RAG, fine-tuning, evals & GPU memory scripts
  - `istmx-tech-docs` — Developer docs, API references, release notes & doc audit checklists
  - `istmx-team-topologies` — Conway's law, 4 team types, interaction modes & fracture planes

### Changed
- **CLI (`bin/cli.js`)**: Direct per-skill install commands (`npx @istmx/skills <skill-name> [--project | --global]`) and `--list` catalog.
- **Documentation & Package**: Updated `README.md` and `package.json` for `https://skills.istmx.xyz` and agent-agnostic `.agents/skills/` usage.
- **Workflow Suite**: Preserved all 20 `istm-workflow/` skills intact.

## [2.1.1] - 2026-11-14
- Package version bump and documentation polish.
