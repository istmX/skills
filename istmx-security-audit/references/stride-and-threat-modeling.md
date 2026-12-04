# STRIDE & Trust-Boundary Threat Modeling (`@istmx/skills`)

## The 4 Adversarial Questions
1. **What are we building?** Map entry points, data stores, external APIs, and trust boundaries.
2. **What can go wrong?** Apply STRIDE across every trust boundary.
3. **What are we going to do about it?** Assign a concrete control or accepted risk.
4. **Did we do a good enough job?** Verify with tests and CI scans.

## STRIDE Matrix
| Threat | Property Violated | Typical Backend Failure | Required Mitigation |
|---|---|---|---|
| **Spoofing** | Authentication | Forged JWT, missing webhook HMAC check | Verify signatures, pin `alg`, `timingSafeEqual` |
| **Tampering** | Integrity | Mass assignment, client-controlled price/role | Strict DTO allowlist, server-derived pricing/roles |
| **Repudiation** | Non-repudiation | No audit log on admin/billing/permission changes | Append-only audit log (`actorId`, `action`, `targetId`, `timestamp`) |
| **Info Disclosure** | Confidentiality | Stack traces in 500s, IDOR, PII in logs | Generic client errors, tenant-scoped queries, log redaction |
| **Denial of Service** | Availability | Unbounded queries, missing timeouts, no rate limits | Pagination caps, request/DB timeouts, rate limiting |
| **Elevation of Privilege** | Authorization | Missing role check on internal/admin route | Default-deny middleware + per-handler capability check |
