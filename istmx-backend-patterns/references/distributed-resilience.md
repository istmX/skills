# Distributed Systems & Resilience Patterns (`@istmx/skills`)

## 1. Transactional Outbox + Idempotent Consumer
Never do a DB write followed by a separate `await queue.publish(...)` without an outbox—if the process crashes between them, state diverges.
- **Write side**: In one DB transaction, update domain tables AND insert a row into `outbox (id, event_type, payload, created_at, published_at)`.
- **Relay**: A worker polls unpublished outbox rows (or reads CDC), publishes to the broker, and marks `published_at`.
- **Consumer side**: Store `event_id` in `processed_events` (PK) inside the consumer's DB transaction so duplicate deliveries are safely ignored.

## 2. Circuit Breaker State Machine
- **CLOSED**: Normal traffic; track consecutive failures or error rate in a sliding window.
- **OPEN**: After threshold (e.g., 5 consecutive failures), fail fast for cooldown (e.g., 30s) without calling downstream.
- **HALF_OPEN**: Allow limited probe requests; `N` consecutive successes → `CLOSED`, any failure → `OPEN`.

## 3. Saga Compensation Over 2PC
Avoid distributed 2-Phase Commit across microservices:
- Model multi-step workflows as an orchestrated Saga where every forward step has an idempotent **compensating action** executed in reverse order on failure.
- Attach a correlation `saga_id` and per-step timeouts; route stuck compensations to a dead-letter queue (DLQ) for operator inspection.

## 4. Isolation Levels & Concurrency
- Most databases default to **Read Committed** (or Snapshot Isolation), which permits **write skew** on check-then-act invariants (e.g., checking balance then inserting a debit).
- Use `SELECT ... FOR UPDATE`, atomic conditional `UPDATE ... WHERE balance >= amount`, or `SERIALIZABLE` / optimistic version columns (`version = version + 1`) on contended invariants.
