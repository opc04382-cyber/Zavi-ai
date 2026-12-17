<instructions>
This file will be automatically added to your context. 
It serves multiple purposes:
  1. Storing frequently used tools so you can use them without searching each time
  2. Recording the user's code style preferences (naming conventions, preferred libraries, etc.)
  3. Maintaining useful information about the codebase structure and organization
  4. Remembering tricky quirks from this codebase

When you spend time searching for certain configuration files, tricky code coupled dependencies, or other codebase information, add that to this CODER.md file so you can remember it for next time.
Keep entries sorted in DESC order (newest first) so recent knowledge stays in prompt context if the file is truncated.
</instructions>

<coder>
## 2026-12-17
- Added user-facing clarity copy for personal-information collection points while keeping website/brand name unchanged; updated owner login/admin sections and proof prompt messaging (`src/components/admin/SuperAdminPanel.tsx`, `src/sections/TheyDidnTBuySection.tsx`).
- Step 5 completed: download + Pro purchase proof flow implemented with DB-backed proof submission records and owner review queue/status actions (`src/sections/Footer.tsx`, `src/services/databaseService.ts`, `src/components/admin/SuperAdminPanel.tsx`, `src/types/superAdmin.ts`).
- Step 4 database persistence completed: super admin settings now sync via database service (browser-local DB default), with sync/save flows and configurable DB persistence key (`src/services/databaseService.ts`, `src/components/admin/SuperAdminPanel.tsx`, `src/config/integrations.ts`, `src/types/superAdmin.ts`).
- Step 3 owner-first admin control completed: added protected owner login gate, session-based admin access, and editable owner payment/WhatsApp/account controls in super admin panel (`src/components/admin/SuperAdminPanel.tsx`, `src/types/superAdmin.ts`, `src/config/integrations.ts`).
- Step 2 CTA wiring completed: fixed dead buttons/links, added mobile menu behavior, enabled FAQ accordions, mapped section anchors (`#home #about #blog #guide #download #contact #faq`), and added proof button validation feedback (`src/sections/Navbar.tsx`, `src/sections/HeroIntroduction.tsx`, `src/sections/StonicCharacter/index.tsx`, `src/sections/LifetimePlan.tsx`, `src/sections/FounderStory.tsx`, `src/sections/Faq.tsx`, `src/components/FaqAccordionRow.tsx`, `src/sections/Footer.tsx`, `src/sections/TheyDidnTBuySection.tsx`).
- Step 1 branding replaced to `Faizan Service` and owner identity to `Faizan Rajak` across SEO metadata, navbar/footer/logo references, founder block, testimonials, FAQs, pricing, and StonicCharacter copy (`index.html`, `src/sections/*`, `src/components/CustomerAIQuote.tsx`, `src/config/integrations.ts`).
- Updated visible brand naming from `FAIZAN` to `Zavi ai` across key UI sections and metadata (`src/sections/*`, `src/components/CustomerAIQuote.tsx`, `src/config/integrations.ts`, `index.html`).
- Completed plan step 1 reference audit and route inventory in `workspace/ROUTE_INVENTORY.md` using `https://stonicai.com/` navigation surfaces and project link evidence.
- Route matrix now explicitly marks inaccessible/non-public routes (not found in public crawl): Sign Up, Dashboard, Admin.
- Added backend-independent owner control center at hash route `#super-admin` via `src/components/admin/SuperAdminPanel.tsx` and conditional rendering in `src/App.tsx`.
- Added modular integration contracts and defaults in `src/types/superAdmin.ts` and `src/config/integrations.ts`.
- Added disconnected-by-default service adapters for database/auth/api/storage/user management in `src/services/*Service.ts`.
- Pricing is centralized in `src/config/pricing.ts` and consumed by `src/sections/LifetimePlan.tsx` and `src/sections/Faq.tsx`.
- UI remains a single-page React app (`src/App.tsx`) with section-based anchors (`#home`, `#pricing`, `#about`, `#contact`) and now includes an owner-only admin hash view.
</coder>
