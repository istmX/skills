# Brownfield Reverse-Engineering Playbook (`@istmx/skills`)

When `--codebase` is passed (or existing source code is detected), bypass user interrogation and extract truth directly from the repository.

## Step 1: Runtime & Dependency Ingestion
Inspect manifest files first:
- **Node/TS**: `package.json` (`dependencies`, `devDependencies`, `scripts`, `workspaces`)
- **Python**: `pyproject.toml`, `requirements*.txt`
- **Go / Rust**: `go.mod`, `Cargo.toml`
- **Infra**: `Dockerfile`, `docker-compose*.yml`, `.github/workflows/*.yml`

Extract:
- Runtime & framework (Next.js App/Pages Router, Express, Fastify, NestJS, FastAPI, Gin, etc.)
- Database & ORM (PostgreSQL, MySQL, SQLite, Redis, Prisma, Drizzle, SQLAlchemy)
- Auth & Validation (Auth.js, Clerk, Supabase, JWT, Zod, Pydantic)

## Step 2: Schema & Route Ingestion
- **Schemas**: Read `prisma/schema.prisma`, `src/db/schema.ts`, `drizzle/`, `migrations/`, or SQLAlchemy models. List real tables, primary keys, foreign keys, and relations.
- **Routes & Entry Points**: Read `app/api/**/route.ts`, `src/routes/**`, `src/controllers/**`, or FastAPI routers. Map actual HTTP methods, paths, and background jobs/crons.
- **Conventions**: Note `src/` vs root layout, path aliases (`tsconfig.json`), test runner, linter, and any existing `AGENTS.md` framework section (e.g., Expo/Next.js).

## Step 3: Hydrate Root Files (Non-Destructively)
1. **`project-overview.md`**: Document real product purpose, domain entities, and primary user/API flows.
2. **`architecture.md`**: Document actual tech stack, module boundaries, database models, and active routes.
3. **`AGENTS.md`**: Preserve all existing framework instructions. Inject or update only the `<!-- istm-architecture:start --> ... <!-- istm-architecture:end -->` block.
