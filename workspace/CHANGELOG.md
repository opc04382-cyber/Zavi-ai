<instructions>
## 🚨 MANDATORY: CHANGELOG TRACKING 🚨

You MUST maintain this file to track your work across messages. This is NON-NEGOTIABLE.

---

## INSTRUCTIONS

- **MAX 5 lines** per entry - be concise but informative
- **Include file paths** of key files modified or discovered
- **Note patterns/conventions** found in the codebase
- **Sort entries by date** in DESCENDING order (most recent first)
- If this file gets corrupted, messy, or unsorted -> re-create it. 
- CRITICAL: Updating this file at the END of EVERY response is MANDATORY.
- CRITICAL: Keep this file under 300 lines. You are allowed to summarize, change the format, delete entries, etc., in order to keep it under the limit.

</instructions>

<changelog>
- 2026-12-17: Kept brand name unchanged and added clear personal-information usage notes at owner login/admin data sections plus proof-code prompt messaging for users (`src/components/admin/SuperAdminPanel.tsx`, `src/sections/TheyDidnTBuySection.tsx`).
- 2026-12-17: Fixed SuperAdminPanel parse/build issue by normalizing owner-session helper near component export boundary to keep top-level module structure clean (`src/components/admin/SuperAdminPanel.tsx`).
- 2026-12-17: Step 5 completed with deterministic download trigger, payment-proof submit form, DB-backed proof records, and owner approve/reject/pending queue in admin (`src/sections/Footer.tsx`, `src/services/databaseService.ts`, `src/components/admin/SuperAdminPanel.tsx`, `src/types/superAdmin.ts`).
- 2026-12-17: Step 4 database integration completed with persistent settings save/sync/hydration using configurable DB key and connected browser-local provider by default (`src/services/databaseService.ts`, `src/components/admin/SuperAdminPanel.tsx`, `src/config/integrations.ts`, `src/types/superAdmin.ts`).
- 2026-12-17: Step 3 owner-first admin control completed with protected owner login gate, session-based access, and editable owner payment/WhatsApp/account/admin-code fields in super admin settings (`src/components/admin/SuperAdminPanel.tsx`, `src/types/superAdmin.ts`, `src/config/integrations.ts`).
- 2026-12-17: Step 2 CTA/button functionality completed with mobile menu toggle, real accordion behavior, functional anchor mapping (`#home/#about/#blog/#guide/#download/#contact/#faq`), dead-button fixes, and proof input validation feedback (`src/sections/Navbar.tsx`, `src/components/FaqAccordionRow.tsx`, `src/sections/Faq.tsx`, `src/sections/Footer.tsx`, `src/sections/TheyDidnTBuySection.tsx`, `src/sections/HeroIntroduction.tsx`, `src/sections/StonicCharacter/index.tsx`, `src/sections/LifetimePlan.tsx`, `src/sections/FounderStory.tsx`).
- 2026-12-17: Step 1 rebrand completed to Faizan Service with owner name Faizan Rajak, updated global logo asset usage, metadata, footer/contact labels, and section copy consistency (`src/assets/faizan-service-logo.svg`, `index.html`, `src/sections/*`, `src/config/integrations.ts`, `src/components/CustomerAIQuote.tsx`).
- 2026-12-17: Renamed visible brand references from FAIZAN to Zavi ai across UI text, config labels, and SEO metadata (`src/sections/*`, `src/components/CustomerAIQuote.tsx`, `src/config/integrations.ts`, `index.html`).
- 2026-12-17: Completed plan step 1 route audit and created deduplicated route matrix with inaccessible-route flags (`workspace/ROUTE_INVENTORY.md`).
- 2026-12-17: Added backend-independent super admin control center and hash-gated owner view (`src/components/admin/SuperAdminPanel.tsx`, `src/App.tsx`).
- 2026-12-17: Added modular integration contracts/defaults and disconnected-by-default ownership config (`src/types/superAdmin.ts`, `src/config/integrations.ts`).
- 2026-12-17: Added service modules for DB/auth/API/storage/user management with explicit safe disconnected states (`src/services/*Service.ts`).
- 2026-12-17: Rebranded visible UI copy from Stonic AI to FAIZAN across navbar/footer/hero/faq/lifetime/testimonials/meta (`src/sections/*`, `src/components/CustomerAIQuote.tsx`, `index.html`).
</changelog>
