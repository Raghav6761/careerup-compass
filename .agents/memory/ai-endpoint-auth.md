---
name: AI endpoint auth via central hub
description: Why /api/chat and /api/anchor-insights delegate auth to the CareerUp hub instead of verifying Clerk JWTs locally
---

The AI endpoints require a Clerk Bearer token verified by forwarding it to the central hub (`GET $CENTRAL_API_URL/api/user/me`, require `isActive && !isExpired`), mirroring the client-side AccessGate exactly.

**Why:** This app has no Clerk secret key (the hub owns the Clerk instance), so local JWT verification isn't possible. Hub delegation keeps a single source of truth for paid access.

**How to apply:** Any new server endpoint that costs money (LLM calls, etc.) must reuse `requireActiveAccess` in server/routes.ts. Notes: dev mode (NODE_ENV !== production) skips the check because no local hub runs; fail closed (503) if hub unreachable; Clerk tokens rotate ~every 60s, so the token-keyed cache/rate-limiter is weak per-user throttling — its real job is blocking unauthenticated cost abuse.
