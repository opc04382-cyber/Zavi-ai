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

<todo id="admin-control-regression-qa">
Run owner admin control regression QA
Validate protected login, owner session behavior, and account/WhatsApp/payment field update-save-export cycle.
</todo>
<todo id="database-persistence-regression-qa">
Run Step 4 database persistence regression QA
Validate save/sync/reset flows, persistence key changes, and hydration from DB record on reload.
</todo>
<todo id="purchase-proof-regression-qa">
Run purchase-proof transaction regression QA
Validate download trigger, proof submit validations, personal-info guidance copy, DB write, and admin approve/reject/pending review cycle.
</todo>
<todo id="cta-regression-qa">
Run CTA regression QA after Step 2 wiring
Verify all links/buttons map correctly on desktop/mobile and no dead interactive point remains.
</todo>
<todo id="final-integration-qa">
Run full integration QA after setup completion
Validate all routes, forms, admin updates, and transaction flow end-to-end before final publish.
</todo>
