# AI Harness Maturity Checklist (`@istmx/skills`)

## Deterministic Repo Checks
1. **Root Context**: `AGENTS.md` exists, is `<= 150` lines, and documents exact test/lint/build commands.
2. **Skill Hygiene**: Every installed skill under `.agents/skills/*/SKILL.md` has valid YAML frontmatter (`name`, `description`) and stays `<= 8 KB`.
3. **Secret & Config Safety**:
   - `.gitignore` ignores `.env*`, `*.key`, `*.pem`.
   - No hardcoded API keys or tokens in `.mcp.json`, `.cursor/`, `.claude/`, or `.agents/`.
4. **CI & Test Gate**:
   - Automated tests + typecheck + lint run in CI.
   - No `.only()`, silent skips, or disabled lint rules masking failures.

## Autonomy Maturity Levels (L0–L5)
- **L0–L1 (Ad-hoc)**: No `AGENTS.md`, no automated tests, inconsistent prompts.
- **L2 (Documented)**: `AGENTS.md` + basic skills installed; capped here if secrets or unsafe permissions exist.
- **L3 (Verified)**: Real test suite + typecheck + lint; capped here if CI is missing or tests are tautological.
- **L4 (Isolated & Gated)**: Worktree isolation for parallel agents + CI gates + protected test/CI files.
- **L5 (Autonomous)**: Full drift detection, bounded fix loops, and reproducible verification ledgers.
