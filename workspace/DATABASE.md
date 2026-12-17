<instructions>
This file tracks your database decisions, conventions, and preferences.
It does NOT store the current schema — entity definitions are injected per-request automatically.
Instead, use this file to remember:
  1. Data storage preferences (e.g., "store image references as storage paths, not full URLs")
  2. Schema conventions (e.g., "always use soft deletes", "snake_case column names", "every table gets createdAt/updatedAt")
  3. Anti-patterns to avoid (e.g., "don't store computed values", "no direct user-to-user foreign keys")
  4. Data flow decisions (e.g., "auth state comes from session, not DB lookup per request")
  5. Indexing and query patterns worth remembering

When the user makes a database-related decision, proactively capture the *why* here so you don't forget it.
Keep entries sorted in DESC order (newest first) so recent decisions stay in prompt context if the file is truncated.
</instructions>

<database>
# Database Decisions & Conventions

## 2026-12-17
- Step 5 added payment-proof transaction persistence keyed by `${database.persistenceKey}.purchase-proofs.v1` with owner-review status lifecycle (`pending/approved/rejected`) and owner note updates.
- Step 4 connected persistent settings storage via `src/services/databaseService.ts` using DB record envelope `{ version, provider, updatedAt, settings }` and configurable key `database.persistenceKey`.
- Default DB mode is now `custom` with provider `browser-local`; this acts as a safe always-on persistence layer before external DB migration.
- Step 3 owner-control settings now include owner identity, WhatsApp number, payment account details, and admin access code in local browser storage until Step 4 DB persistence is connected.
- Step 1 route inventory is documented in `workspace/ROUTE_INVENTORY.md`; inaccessible routes are explicitly flagged and must not be fabricated into persisted records.
- Backend-independent ownership mode added: all integration modules are disconnected by default and no external DB/API/auth service is called.
- Super admin settings are stored locally in browser storage key `faizan.super-admin.settings.v1` until owner connects a real backend.
- Treat pricing as config-driven (`src/config/pricing.ts`) until admin-backed persistence is added.
- Next DB phase should persist: branding, pricing plans, publish states, auth sessions, and role assignments server-side.
</database>
