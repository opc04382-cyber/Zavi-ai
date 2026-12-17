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
- Added backend-independent owner control center at hash route `#super-admin` via `src/components/admin/SuperAdminPanel.tsx` and conditional rendering in `src/App.tsx`.
- Added modular integration contracts and defaults in `src/types/superAdmin.ts` and `src/config/integrations.ts`.
- Added disconnected-by-default service adapters for database/auth/api/storage/user management in `src/services/*Service.ts`.
- Pricing is centralized in `src/config/pricing.ts` and consumed by `src/sections/LifetimePlan.tsx` and `src/sections/Faq.tsx`.
- UI remains a single-page React app (`src/App.tsx`) with section-based anchors (`#home`, `#pricing`, `#about`, `#contact`) and now includes an owner-only admin hash view.
</coder>
