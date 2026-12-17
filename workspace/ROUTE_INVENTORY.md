# Step 1 — Reference Audit and Route Inventory

## Scope used for this audit
- Primary reference crawled: `https://stonicai.com/`
- Discovery method: visible header links, footer columns, CTA buttons, and internal links found in current project files.
- Constraint applied: inaccessible or non-public routes are explicitly flagged and not fabricated.

## Route Matrix

| Route | Full URL | Source Areas | Discovery Status | Notes |
|---|---|---|---|---|
| `/` | https://stonicai.com/ | Header, footer, logo links | Accessible | Home / overview route. |
| `/about` | https://stonicai.com/about | Header, footer, body CTA | Accessible | Company story page. |
| `/pricing` | https://stonicai.com/pricing | Header, footer, CTA buttons | Accessible | Pricing and plans page. |
| `/download` | https://stonicai.com/download | Header, footer, hero/footer CTA | Accessible | Download route for desktop app. |
| `/blog` | https://stonicai.com/blog | Header, footer | Accessible | Blog index. |
| `/guide` | https://stonicai.com/guide | Header, footer | Accessible | Guide/help content route. |
| `/contact` | https://stonicai.com/contact | Header, footer | Accessible | Contact route. |
| `/sign-in` | https://stonicai.com/sign-in | Header | Accessible (auth-gated flow) | Entry to authentication flow. |
| `/ai-character-for-pc` | https://stonicai.com/ai-character-for-pc | Footer (Product) | Accessible | Product-focused detail route. |
| `/stonic-cloud` | https://stonicai.com/stonic-cloud | Footer (Product) | Accessible | Cloud product route. |
| `/releases` | https://stonicai.com/releases | Footer (Product) | Accessible | Release listing route. |
| `/changelog` | https://stonicai.com/changelog | Footer (Product) | Accessible | Changelog route. |
| `/reviews` | https://stonicai.com/reviews | Footer (Product) | Accessible | Reviews/social proof route. |
| `/voice-control` | https://stonicai.com/voice-control | Footer (Features) | Accessible | Feature route. |
| `/everyday-help` | https://stonicai.com/everyday-help | Footer (Features) | Accessible | Feature route. |
| `/privacy-and-control` | https://stonicai.com/privacy-and-control | Footer (Features) | Accessible | Feature route. |
| `/use-cases` | https://stonicai.com/use-cases | Footer (Resources) | Accessible | Use-case listing route. |
| `/compare` | https://stonicai.com/compare | Footer (Resources) | Accessible | Comparison hub route. |
| `/copilot-alternative` | https://stonicai.com/copilot-alternative | Footer (Resources) | Accessible | Comparison sub-route. |
| `/cortana-replacement` | https://stonicai.com/cortana-replacement | Footer (Resources) | Accessible | Comparison sub-route. |
| `/urdu-hindi` | https://stonicai.com/urdu-hindi | Footer (Resources) | Accessible | Localized content route. |
| `/remote` | https://stonicai.com/remote | Footer (Resources) | Accessible | Android/iPhone remote route (label-mapped). |
| `/is-stonic-ai-free` | https://stonicai.com/is-stonic-ai-free | Footer (Resources) | Accessible | Pricing FAQ-like route. |
| `/faq` | https://stonicai.com/faq | Footer/body references | Accessible | FAQ route (or anchored section equivalent). |
| `/terms` | https://stonicai.com/terms | Footer (Legal) | Accessible | Terms route. |
| `/privacy` | https://stonicai.com/privacy | Footer (Legal) | Accessible | Privacy route. |
| `/refund` | https://stonicai.com/refund | Footer (Legal) | Accessible | Refund policy route. |
| `/delivery` | https://stonicai.com/delivery | Footer (Legal) | Accessible | Delivery/policy route. |

## Required Routes from Plan — Accessibility Mapping

| Planned Route | Discovery Result | Status |
|---|---|---|
| About | Found (`/about`) | Accessible |
| Features | Found as multiple feature routes (`/voice-control`, `/everyday-help`, `/privacy-and-control`) | Accessible |
| Pricing | Found (`/pricing`) | Accessible |
| Download | Found (`/download`) | Accessible |
| Blog | Found (`/blog`) | Accessible |
| Guides | Found (`/guide`) | Accessible |
| Contact | Found (`/contact`) | Accessible |
| Sign In | Found (`/sign-in`) | Accessible (auth entry) |
| Sign Up | Not directly found in visible crawl | Inaccessible/Not exposed |
| Dashboard | Not publicly linked in visible crawl | Inaccessible/Not exposed |
| Admin | Not publicly linked in visible crawl | Inaccessible/Not exposed |

## Inaccessible / Auth-Gated Notes
- Sign-in entry exists, but account-internal pages are auth-gated and not publicly traversable from anonymous crawl.
- No public direct links for sign-up, dashboard, or admin were discovered in visible navigation surfaces.
- These are marked as inaccessible/non-public for reconstruction planning and will not be invented without source evidence.

## Step Outcome
- Step 1 completed: route inventory captured and deduplicated.
- Inaccessible pages explicitly flagged for final reporting.
- Local app owner route remains hash-gated at `#super-admin` and is now protected by owner credential verification in-app.
- Step 5 purchase-proof flow uses existing in-page anchors (`#download`, `#contact`) and does not introduce new public routes.
