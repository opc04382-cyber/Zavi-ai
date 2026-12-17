<instructions>
This file powers chat suggestion chips. Keep it focused and actionable.

# Be proactive
- Suggest ideas and things the user might want to add *soon*. 
- Important things the user might be overlooking (SEO, more features, bug fixes). 
- Look specifically for bugs and edge cases the user might be missing (e.g., what if no user has logged in).

# Rules
- Each task must be wrapped in a "<todo id="todo-id">" and "</todo>" tag pair.
- Inside each <todo> block:
  - First line: title (required)
  - Second line: description (optional)
- The id must be a short stable identifier for the task and must not change when you rewrite the title or description.
- You should proactively review this file after each response, even if the user did not explicitly ask, maintain it if there were meaningful changes (new requirement, task completion, reprioritization, or stale task cleanup).
- Think BIG: suggest ambitious features, UX improvements, technical enhancements, and creative possibilities.
- Balance quick wins with transformative ideas — include both incremental improvements and bold new features.
- Aim for 3-5 high-impact tasks that would genuinely excite the user.
- Tasks should be specific enough to act on, but visionary enough to inspire.
- Remove or rewrite stale tasks when completed, obsolete, or clearly lower-priority than current work.
- Re-rank by impact and user value, not just urgency.
- Draw inspiration from the project's existing features — what would make them 10x better?
- Don't be afraid to suggest features the user hasn't explicitly mentioned.
</instructions>

<todo id="wire-firebase-live">
Wire the new admin config to a real Firebase project
Implement secure runtime bootstrapping from owner-provided Firebase settings with validation and fail-safe fallback.
</todo>
<todo id="build-auth-backend">
Implement production auth and session backend
Add secure signup/login/logout/reset APIs, hashed passwords, server-side sessions, and protected account routes.
</todo>
<todo id="add-admin-rbac">
Enforce server-side RBAC for super admin
Back the current role matrix with real permission checks, admin audit logs, and owner-only route protection.
</todo>
<todo id="connect-database-cms">
Persist admin-managed settings in database
Store branding, pricing, integrations, page content, and publish states via secure CRUD APIs.
</todo>
<todo id="add-e2e-audit-suite">
Add automated full-site and admin security test suite
Use Playwright to test flows, console/network failures, responsive behavior, and auth/authorization boundaries.
</todo>
