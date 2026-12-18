# PyDataUI Docs — Developer-First Plan
**Target:** https://rajboopathiking.github.io/pydataui/ (MkDocs Material today)
**Goal (only goal):** attract developers → first app runs in <2 minutes → GitHub ⭐ + `pip install pydataui` usage.
  Today: **1 star**. Every design decision below is judged by that funnel.
**Status:** ✅ IMPLEMENTED in `pydataui-repo/` (MkDocs, `mkdocs build --strict` passes; old docs preserved in `legacy-docs/`, all 45 old URLs redirect). Not yet pushed — push to `main` triggers `deploy-docs.yml`.

---

## 1. Why current docs lose developers (verified on live site)
1. **45 pages**, URLs like `/STREAMLIT_MIGRATION_AND_RAPID_PROTOTYPING_GUIDE/` — unmemorable, unshareable.
   Two blog posts + a LinkedIn post are published *inside* the docs.
2. **Jargon navigation:** "Main Track (Streamlit DX on FastAPI)", "Declarative Scale (Reflex Track)",
   "Secondary & Optional Surfaces" — a first-time dev cannot guess where to click.
3. **Homepage = wall of text:** 52-themes list (24 names in one sentence), an 80-column ASCII architecture
   diagram, and a 13-row comparison table all sit *before* the visitor reaches a runnable example.
4. **Wrong first example:** the Quick Start opens with the long declarative `Container/Card/Flex` API —
   while the actual selling point ("Streamlit-simple but on FastAPI, 0 script re-runs") is the short
   procedural `pdu.write(df)` / `pdu.metric()` style. Two APIs, no clear "start here".
5. **Conflicting claims to reconcile before redesigning** (must fix, not decorate):
   GitHub README says "powered by pyrustapi (Rust)", PyPI v2 says "native FastAPI, no Rust compilation";
   versions mix `0.2.1` fixes with `2.26.1` features on the same pages. One source of truth needed.
6. What already works — keep it: MkDocs Material (fast, searchable, GitHub-Pages native), real code
   snippets, honest `CAPABILITIES_AND_LIMITATIONS` page, comparison table, tutorials (AI chat, dashboard, RBAC).

## 2. Principle: code-first, 5-second rule
A developer landing on the docs must, **without scrolling**, see: what it is (1 line), the 5-line app,
`pip install`, and a "⭐ Star on GitHub" button. Prose is the garnish; **every concept page follows
Show → Run → Explain**: runnable snippet first (copy button), screenshot/GIF of output second, 3–5 lines of
explanation last. If a page has no complete runnable example, it isn't finished.

## 3. New information architecture (45 pages → ~16, Diátaxis)
```
Home            /                     hero + quickstart + why (see §4)
Get Started     /getting-started/     install, 5-min first app, project layout
Guides          /guides/dashboard/    analytics dashboard end-to-end (code at every step)
                /guides/ai-chat/      AI agent chat (from existing tutorial)
                /guides/auth/         JWT + RBAC + API keys (from AUTHENTICATION)
                /guides/fastapi/      embed in / mount on existing FastAPI (pdu.get_fastapi, pdu.mount)
                /guides/streamlit-migration/  side-by-side st.* → pdu.* conversion table + code
Concepts        /concepts/state/      State, StateVar, reactivity, 0 re-runs (how HTMX swap works)
                /concepts/components/ layout, forms, data, charts — gallery with snippet per component
                /concepts/themes/     52 themes: visual picker grid, ONE code block, not 24 names in prose
                /concepts/sharing/    share=True tunnels, notebooks/Colab
Reference       /reference/components/  auto-generated signatures (mkdocstrings from source, never hand-written)
                /reference/api/         auto REST/OpenAPI at /api/{State}
Production      /production/          deploy, sessions/CSRF hardening, benchmarks (measured, dated)
                /production/limits/   capabilities & limitations (keep — honesty is a feature)
Community       /community/           contributing, code of conduct, templates gallery
```
Retired/merged: blog + LinkedIn posts → move to GitHub Discussions/Medium; duplicate
`PRODUCTION_READINESS*`, `MIGRATION_*`, `*_GUIDE` overlaps → merged into the pages above,
with **URL redirects** (mkdocs-redirects) from every old path so existing links/search results survive.

## 4. Homepage wireframe (top → bottom, each block ≤1 screen)
1. **Hero:** logo · *"Streamlit-simple Python UI. Real FastAPI underneath. Zero JavaScript."*
   `pip install pydataui` [copy btn] · [⭐ Star on GitHub] · [▶ 5-min quickstart]
   Runtime badges: PyPI version, Python ≥3.9, tests, license, downloads (shields.io, live).
2. **The 10-second app:** left = complete `app.py` (~15 lines: dashboard with `pdu.write(df)`, `pdu.metric`, chart);
   right = animated GIF/screenshot of it running. Tabs: `pip` / `uv` / `poetry`. Output URL shown.
3. **Streamlit → PyDataUI in 30 s:** 6-row conversion table (`st.write`→`pdu.write`, `st.sidebar`→`with pdu.sidebar():`, …) — the #1 migration hook, with full guide link.
4. **Why (5 bullets max):** 0 script re-runs · runs *inside* your FastAPI app (`/docs` Swagger free) ·
   auto REST from State · JWT/RBAC/API keys · `share=True` public link. Each bullet links to its guide.
5. **Pick your path (3 cards):** "I have a FastAPI app" → /guides/fastapi/ · "I'm migrating from Streamlit" → /guides/streamlit-migration/ · "Building a dashboard/AI app" → /guides/.
6. **Mini comparison table** (PyDataUI vs Streamlit vs Reflex, 6 rows only — full version in Concepts).
7. **Footer strip:** GitHub, PyPI, Medium, "Star us — it genuinely helps" + contributing link.

## 5. Code & interactivity rules (developer-friendly means fast to copy-run)
- Every snippet: complete & runnable standalone (`imports → app → run`), copy button, filename shown (`app.py`), expected output/URL noted.
- Tabs for variants (pip/uv, procedural/declarative) using MkDocs `tabbed` blocks — never two conflicting examples in prose.
- Light-only interactivity on GitHub Pages: copy buttons, tabbed installs, theme-picker screenshot grid, collapsible "deep dive" sections. **No 3D/WebGL/games** — docs must load fast and read well printed/on mobile.
- Syntax theme + dark mode default; line-length ≤88 in examples so they copy into real projects unchanged.
- `QUICKREF`/cheat-sheet page: one-page component cheat sheet (the most-shared page type for devs).

## 6. Conversion mechanics (stars & usage, honestly)
- ⭐ Star CTA in hero + sidebar + end of Quick Start ("Star to bookmark — 1 click, helps others find it"). Never fake counts/popups blocking content.
- Shields on README/docs: PyPI version/downloads, CI status, license — live numbers build trust.
- Shareable assets: OG/social-preview image, per-page meta descriptions, clean URLs (§3) people can paste in issues/Stack Overflow.
- "Used by" honesty: no invented logos/testimonials. This week, seed real proof: 3 template repos (dashboard, AI chat, FastAPI-mount) linked from Guides.
- Release loop: changelog page + GitHub Releases link; docs version pinned to PyPI version (fix §1.5 drift first).

## 7. Tech & migration
- **Stay on MkDocs Material** (zero hosting change, search + versioning free). Add: `mkdocs-redirects`,
  `mkdocstrings` (API reference generated from code — kills hand-written signature drift), `pymdownx.tabbed/superfences`.
- Custom homepage only via `docs/index.md` overrides + small CSS (hero, cards, conversion table) — no framework rewrite, Pages-safe.
- Redirect map old→new for all 45 current URLs; sitemap regenerated; test with `mkdocs build --strict`.

## 8. Build phases
1. **Foundation:** fix claim/version truth (§1.5), new IA/nav, redirects, homepage hero + 10-s app + tabs. *(the funnel fix)*
2. **Code pass:** rewrite Getting Started + 4 Guides code-first (each ≤5 min to first run); Streamlit conversion table.
3. **Reference:** mkdocstrings component/API reference; themes picker grid; cheat-sheet page.
4. **Polish:** screenshots/GIFs of every example actually running, OG image, mobile/print check, `mkdocs build --strict` + link check.

## 9. Success metrics (measure, don't guess)
GitHub stars (baseline 1), PyPI downloads/week, docs visitors landing→/getting-started click-through,
time-to-first-snippet-copy if measurable via analytics. Review after 4 weeks live; iterate on the weakest step.

---
**Needs from you before build:** ① confirm canonical story (Rust pyrustapi vs native-FastAPI-only claim — which is true for current PyPI 2.x?), ② screenshots/GIFs or should I generate/run examples?, ③ keep MkDocs Material or open to Docusaurus?
