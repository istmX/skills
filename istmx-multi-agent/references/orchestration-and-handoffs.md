# Multi-Agent Orchestration & Handoff Protocol (`@istmx/skills`)

## 1. Team Topologies (Keep It Small: 2–4 Workers)
- **Feature Slice**: 1 coordinator + 2–3 implementers on disjoint modules/worktrees + 1 reviewer.
- **Parallel Debugging**: 2–3 investigators each testing a distinct failure hypothesis concurrently.
- **Bug Council (Escalation)**: When a bug survives 2+ fix attempts, dispatch 3–5 independent analysts (Root-Cause Tracer, Code Archaeologist, Systems Thinker, Adversarial Tester) and synthesize before editing.

## 2. Context Budget & Anti-Bloat Rules
- Pass specs, plans, and diffs **by file path** (`docs/spec.md`, `.tmp/task-2.diff`), never pasted inline.
- Workers write detailed output to a task report file and return `< 15` lines to the coordinator.
- Workers must **never** spawn nested subagents unless explicitly authorized.

## 3. 4-Tier Failure & Escalation Chain
1. **Retry (Rounds 1–2)**: Resume worker with exact failing test output and file/line feedback.
2. **Fresh Worker + Higher Model (Round 3)**: Spawn a clean worker with a sharper brief if the same error repeats twice.
3. **Diagnostic Escalation (Round 4)**: Pause implementation and run root-cause analysis.
4. **Human Gate (Round 5)**: Stop, log the blocker in `progress.md`, and ask the user.
