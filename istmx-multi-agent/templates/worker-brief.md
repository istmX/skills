# Worker Task Brief (`@istmx/skills`)

- **Task ID**: `{task_id}`
- **Goal**: {one_sentence_goal}
- **Spec / Plan Path**: `{path_to_spec_or_plan}`

## File Scope (Strict)
- **Allowed Files**: `{allowed_files_or_globs}`
- **Forbidden Files**: `{forbidden_files_or_dirs}`
- **Max Files Changed**: `{max_files}`
- **Rule**: Touch nothing outside Allowed Files. Log any unrelated issues in `out-of-scope-observations.md`.

## Interface Contract
- **Consumes**: `{input_types_or_ports}`
- **Produces**: `{output_types_or_exports}`

## Verification Command
Run and paste fresh output before reporting done:
```bash
{test_and_typecheck_command}
```

## Return Format (`< 15` lines)
- Status: `DONE | BLOCKED`
- Files Changed: `<list>`
- Verification: `<command + exit code + pass/fail counts>`
- Notes / Blockers: `<1-2 lines>`
