# PyDataUI Docs Site — Final Notes

**Live site:** https://aiboopathiraj.github.io/pydataui/ (GitHub Pages, `gh-pages` branch, legacy source `/`)
**Source:** `docs-site/` — Next.js 16 App Router + React 19 + TypeScript, static export (`output: 'export'`)
**Status:** implemented, verified locally, ready to deploy via `.github/workflows/deploy-docs.yml`

## Goal
Developer-first documentation that attracts Python developers and turns visitors into `pip install pydataui` users
and GitHub stars. Every page shows runnable code first, explanation second; the existing docs content is preserved
and rewritten as a polished HTML/CSS/JS site (no MkDocs Material).

## How content maps to the existing `docs/*.md`
The markdown files in `docs/` remain the source content; each one is represented by a page in the new UI:

| Existing markdown | New route |
|---|---|
| `docs/index.md` | `/` (landing) and `/docs` (Introduction) |
| `docs/getting-started.md` | `/docs/getting-started` |
| `docs/concepts/state.md` (incl. Streamlit migration) | `/docs/core/state` |
| `docs/concepts/components.md` | `/docs/core/components` |
| `docs/guides/dashboard.md` + data-science notes | `/docs/core/data` |
| `docs/guides/fastapi.md` | `/docs/integrations/fastapi` |
| `docs/guides/auth.md` | `/docs/integrations/auth` |
| `docs/guides/ai-chat.md` | `/docs/integrations/ai` |
| `docs/concepts/themes.md` | `/docs/customize/themes` |
| `docs/production.md` + `docs/concepts/sharing.md` | `/docs/deployment` |
| `docs/reference/quickref.md` | `/docs/cheat-sheet` |
| `docs/community.md` | `/docs/community` |
| `docs/reference/components.md` | `/docs/reference/api` (parsed at build time by `lib/apiReference.ts` — 407 exports, 38 modules) |

Additional pages written for gaps in the old docs: Forms & validation (`/docs/core/forms`), Routing & pages
(`/docs/core/routing`), CLI reference (`/docs/cli`).

## Content & code rules
- Code examples shown in full (`CodeFile`) are real, tested Python files in `examples/docs/*.py` and
  `examples/counter_app.py`, read at build time via `lib/snippets.ts`. They are only code samples embedded in the
  pages — nothing extra is added to the `pydataui` package.
- Short fragments use inline `CodeBlock` / `Terminal` with Shiki syntax highlighting and copy buttons.
- `lib/apiReference.ts` parses the existing `docs/reference/components.md` at build time, so the API reference
  cannot drift from the repository reference.
- Product facts: PyDataUI 2.26.1; native FastAPI/Starlette core (`pyrustapi` optional); 20 procedural shadcn
  palettes + 32 curated themes = 52; State mutations require CSRF (Bearer exempt); all GitHub links point to
  `aiboopathiraj/pydataui`.

## Site structure (docs-site/)
- `app/` — landing, 16 docs routes, metadata/OpenGraph, `sitemap.ts`, `robots.ts`, `icon.svg`.
- `components/` — Header (search + mobile drawer + theme toggle), Sidebar, Toc, DocsShell, CodeBlock/CodeFile,
  Tabs, ThemeGrid (filter + click-to-copy), ApiReference (filter/search/copy), Search modal (⌘K / `/`).
- `content/` — `nav.ts`, `search.ts`, generated `themes.ts`.
- `lib/` — `snippets.ts`, `apiReference.ts`.
- `scripts/redirects.mjs` — post-build redirects for old MkDocs URLs and `mkdocs.yml` redirect_maps
  (58 legacy pages emitted into `out/`).
- `scripts/og.py` — generates `public/og.png` (1200×630 social card).
- `public/` — `favicon.svg`, `og.png`.
- Build: `npm run build` → `next build && node scripts/redirects.mjs` (run inside `docs-site/`).

## Verification performed
- Clean `npm run build` succeeds (17 real routes + `/icon.svg`, `/robots.txt`, `/sitemap.xml`, 58 redirects).
- All Python snippets verified against editable `pydataui` 2.26.1 in `.venv-docs`; all 59 Python blocks parse with
  `ast.parse`; every `pdu.*` attribute used exists; key example apps run under the harness
  (`verify_docs_snippets.py`).
- Link/anchor checker across built HTML: 0 errors; all assets, redirects and search anchors resolve.
- Headless Chromium visual + interaction QA at 1440px and 390px, dark and light: theme toggle persists, search
  filters/keyboard navigation, copy buttons, theme filter/copy, API reference search/select/expand/copy, mobile
  drawer and search; 0 console/page errors; no horizontal overflow on mobile.
- Local static hosting under `/pydataui/` returns 200 for all routes and legacy redirects
  (`FASTAPI_INTEGRATION_GUIDE/`, `guides/fastapi/`, `reference/quickref/`, `API_REFERENCE/`, `CONTRIBUTING/`,
  `MOBILE_AND_DESKTOP/`, …).

## Deployment
- `.github/workflows/deploy-docs.yml`: Node 22, `npm ci` + `npm run build` in `docs-site`, touches
  `out/.nojekyll`, publishes `docs-site/out` to the `gh-pages` branch with `peaceiris/actions-gh-pages@v4`
  (`force_orphan: true`).
- Triggers on pushes to `main` touching `docs-site/**`, `docs/reference/components.md`, `examples/docs/**`,
  `examples/counter_app.py`, or the workflow file; also `workflow_dispatch`.
- GitHub Pages is configured to serve the `gh-pages` branch root (legacy source); that stays unchanged.
- Live metadata: canonical/OG URLs use `https://aiboopathiraj.github.io/pydataui/`; `og.png` at `/pydataui/og.png`.

## Notes / follow-ups
- README and `pydataui docs` CLI now point to `https://aiboopathiraj.github.io/pydataui/`.
- Optional polish: real screenshots/GIFs of running apps; live GitHub stars badge once > 0.
- Old MkDocs markdown in `docs/` and `mkdocs.yml` stay in the repo as source/reference; the Next.js site is the
  published artifact.
