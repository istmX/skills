# API & Database Engineering Patterns (`@istmx/skills`)

## 1. PostgreSQL Table Design Defaults
- Normalize to 3NF first; denormalize only with measured read-latency evidence.
- **Primary Keys**: `BIGINT GENERATED ALWAYS AS IDENTITY` or `UUID` (`uuidv7()` / `gen_random_uuid()`). Avoid legacy `serial`.
- **Timestamps**: Always `TIMESTAMPTZ` stored in UTC.
- **Money**: Always `NUMERIC(19, 4)` or integer minor units (`amount_cents BIGINT`). Never `FLOAT` or `DOUBLE`.
- **Strings**: `TEXT` + `CHECK (char_length(col) <= N)` instead of arbitrary `VARCHAR(N)`.
- **Foreign Keys**: Always add an explicit `CREATE INDEX` on every foreign key column.

## 2. Eliminating N+1 Queries
- *Bad*: Fetching 50 orders, then looping `await db.user.findUnique({ where: { id: order.userId } })`.
- *Good*: Fetch all `userIds` in one `WHERE id IN (...)` query (or SQL `JOIN` / `json_agg`), then index into a `Map<UserId, User>`.

## 3. Expand → Migrate → Contract (Zero-Downtime Renames)
1. **Expand**: Add the new column (`nullable`), deploy code that dual-writes to both old and new columns and reads from old (falling back to new).
2. **Migrate**: Backfill existing rows in small batches (`LIMIT 1000`) with throttling.
3. **Switch & Contract**: Deploy code reading from the new column; once verified, stop writing the old column and drop it in a later migration.

## 4. Connection Pooling & Caching
- Use connection pooling (e.g., PgBouncer) before scaling DB CPU; each raw Postgres connection consumes significant RAM (~10 MB).
- **Cache-Aside**: Always set explicit TTLs with `±10–20%` jitter (or singleflight/mutex locking) to prevent cache stampedes.
