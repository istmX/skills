# Auth, Session & API Hardening Checklist (`@istmx/skills`)

## 1. Authentication & Token Checklist
- [ ] Passwords hashed with `argon2id` or `bcrypt` (never plain SHA).
- [ ] Access JWTs expire in `<= 15 minutes`; `alg` explicitly pinned (reject `alg: none`).
- [ ] Refresh tokens are opaque, stored hashed in DB, rotated on every use, and invalidated on reuse/logout.
- [ ] Browser cookies set `HttpOnly; Secure; SameSite=Lax` (or `Strict`).
- [ ] Constant-time comparison (`timingSafeEqual`) used for webhook signatures, API keys, and reset tokens.

## 2. Authorization (IDOR / BOLA Prevention)
- [ ] Every `GET/PATCH/DELETE /resource/:id` scopes the DB query by `AND tenant_id = $1` / `AND owner_id = $1`.
- [ ] Admin routes verify role/claim server-side on every request, not only in frontend UI.
- [ ] Mass assignment prevented via explicit Zod/Pydantic allowlists (never `db.update(req.body)`).

## 3. Injection, File Upload & Secret Scans
Run quick scans before shipping:
```bash
rg -n "(SELECT|INSERT|UPDATE|DELETE).*\$\{|eval\(|new Function\(|dangerouslySetInnerHTML" src/
rg -n "(sk_live_|AIza|ghp_|-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY-----)" .
```
