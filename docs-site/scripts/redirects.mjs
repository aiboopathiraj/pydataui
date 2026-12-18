// Post-build redirects for the static export.
//
// The previous MkDocs site published extensionless, directory-style URLs
// (e.g. /pydataui/guides/fastapi/ and /pydataui/FASTAPI_INTEGRATION_GUIDE/)
// plus every legacy redirect from mkdocs.yml. GitHub Pages is still serving
// those URLs from inbound links and search results, so this script emits a
// tiny static redirect page for each one inside `out/`.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', 'out');
const base = '/pydataui';

if (!existsSync(outDir)) {
  console.error(`redirects: ${outDir} does not exist — run "next build" first.`);
  process.exit(1);
}

// New-site routes, keyed by the old MkDocs markdown source path.
const mdRoutes = {
  'index.md': '/docs/',
  'getting-started.md': '/docs/getting-started/',
  'concepts/state.md': '/docs/core/state/',
  'concepts/components.md': '/docs/core/components/',
  'concepts/themes.md': '/docs/customize/themes/',
  'concepts/sharing.md': '/docs/deployment/#surfaces',
  'guides/dashboard.md': '/docs/core/data/',
  'guides/ai-chat.md': '/docs/integrations/ai/',
  'guides/fastapi.md': '/docs/integrations/fastapi/',
  'guides/auth.md': '/docs/integrations/auth/',
  'guides/streamlit-migration.md': '/docs/core/state/#streamlit-migration',
  'reference/components.md': '/docs/reference/api/',
  'reference/quickref.md': '/docs/cheat-sheet/',
  'production.md': '/docs/deployment/',
  'community.md': '/docs/community/',
};

// Legacy redirect map from mkdocs.yml (old URL -> old markdown target).
const mkdocsRedirects = {
  'STREAMLIT_MIGRATION_AND_RAPID_PROTOTYPING_GUIDE.md': 'guides/streamlit-migration.md',
  'STREAMLIT_TO_PYDATAUI_COOKBOOK.md': 'guides/streamlit-migration.md',
  'PYDATAUI_VS_REACT_AND_STREAMLIT.md': 'index.md',
  'PYDATAUI_VS_REFLEX.md': 'index.md',
  'WEB_TO_PYDATAUI_COMPARISON.md': 'guides/streamlit-migration.md',
  'QUICKREF.md': 'reference/quickref.md',
  'COOKBOOK.md': 'reference/quickref.md',
  'FASTAPI_INTEGRATION_GUIDE.md': 'guides/fastapi.md',
  'FASTAPI_AND_INTERNAL_TOOLING_GUIDE.md': 'guides/fastapi.md',
  'FASTAPI_MOUNTING_AND_CONFLICTS.md': 'guides/fastapi.md',
  'CLIENT_SIDE_AND_SSR_GUIDE.md': 'concepts/state.md',
  'ARCHITECTURE.md': 'concepts/state.md',
  'MODULAR_ARCHITECTURE_AND_ORGANIZATION_GUIDE.md': 'concepts/state.md',
  'COMPONENTS_REFERENCE.md': 'reference/components.md',
  'API_REFERENCE.md': 'reference/components.md',
  'DATA_COMPONENTS.md': 'concepts/components.md',
  'COMMUNITY_COMPONENTS_AND_JSX_GUIDE.md': 'concepts/components.md',
  'CSS_REFERENCE.md': 'concepts/themes.md',
  'CUSTOMIZATION.md': 'concepts/themes.md',
  'DATA_TEMPLATES.md': 'guides/dashboard.md',
  'TEMPLATE_GALLERY.md': 'guides/dashboard.md',
  'AUTHENTICATION.md': 'guides/auth.md',
  'tutorials/ENTERPRISE_RBAC_AND_AUTH.md': 'guides/auth.md',
  'tutorials/BUILDING_AI_AGENT_CHAT.md': 'guides/ai-chat.md',
  'tutorials/BUILDING_ANALYTICS_DASHBOARD.md': 'guides/dashboard.md',
  'PYTHON_DX_AND_MODERN_UI_GUIDE.md': 'concepts/sharing.md',
  'MOBILE_AND_DESKTOP.md': 'concepts/sharing.md',
  'MOBILE_OPTIMIZATION_AND_ARCHITECTURE.md': 'concepts/sharing.md',
  'NATIVE_OFFLINE_AND_STANDALONE.md': 'concepts/sharing.md',
  'DEPLOYMENT.md': 'production.md',
  'CAPABILITIES_AND_LIMITATIONS.md': 'production.md',
  'PRODUCTION_READINESS.md': 'production.md',
  'PRODUCTION_READINESS_AND_DX_AUDIT.md': 'production.md',
  'V2_SEVEN_PILLARS_AND_HARDENING.md': 'production.md',
  'BENCHMARKS.md': 'production.md',
  'TROUBLESHOOTING.md': 'production.md',
  'MIGRATION_0_2_1.md': 'production.md',
  'MIGRATION_0_3_0.md': 'production.md',
  'DOCS_DEVELOPER_GUIDE.md': 'community.md',
  'CONTRIBUTING.md': 'community.md',
  'CODE_OF_CONDUCT.md': 'community.md',
  'BLOG_POST_LAUNCH.md': 'community.md',
  'BLOG_POST_NEXTJS_VS_PYDATAUI.md': 'community.md',
  'LINKEDIN_POST.md': 'community.md',
};

function html(destination) {
  const target = `${base}${destination}`;
  const escaped = target.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<link rel="canonical" href="${escaped}">
<meta http-equiv="refresh" content="0; url=${escaped}">
<meta name="robots" content="noindex">
<script>window.location.replace(${JSON.stringify(target)} + window.location.hash);</script>
</head>
<body>
<p>This page moved to <a href="${escaped}">${escaped}</a>.</p>
</body>
</html>
`;
}

let written = 0;

function emit(relDir, destination) {
  const dir = path.join(outDir, relDir);
  mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'index.html');
  // Never overwrite a real exported page.
  if (existsSync(file)) {
    console.warn(`redirects: skipping existing page ${relDir}/index.html`);
    return;
  }
  writeFileSync(file, html(destination), 'utf8');
  written += 1;
}

// 1. Current MkDocs pages: docs/guides/fastapi/ -> /pydataui/docs/integrations/fastapi/
for (const [source, destination] of Object.entries(mdRoutes)) {
  if (source === 'index.md') continue;
  emit(source.replace(/\.md$/, ''), destination);
}

// 2. Legacy redirect pages: FASTAPI_INTEGRATION_GUIDE/ -> /pydataui/docs/integrations/fastapi/
for (const [source, mdTarget] of Object.entries(mkdocsRedirects)) {
  const destination = mdRoutes[mdTarget];
  if (!destination) {
    console.warn(`redirects: no route mapped for ${mdTarget}`);
    continue;
  }
  emit(source.replace(/\.md$/, ''), destination);
}

// The new site's landing page (out/index.html) replaces the old root page, so
// /pydataui/index.html already resolves to the new home. Nothing to emit there.
console.log(`redirects: wrote ${written} legacy redirect pages into out/`);
