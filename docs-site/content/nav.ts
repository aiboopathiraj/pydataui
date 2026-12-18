export type NavItem = { title: string; href: string; description?: string; badge?: string };
export type NavGroup = { title: string; items: NavItem[] };

export const docsNav: NavGroup[] = [
  {
    title: 'Getting started',
    items: [
      { title: 'Introduction', href: '/docs', description: 'What PyDataUI is and why it exists.' },
      { title: 'Quickstart', href: '/docs/getting-started', description: 'Install and run your first app in 2 minutes.' },
    ],
  },
  {
    title: 'Core concepts',
    items: [
      { title: 'State & reactivity', href: '/docs/core/state', description: 'session_state, State classes, actions and zero re-runs.' },
      { title: 'Components', href: '/docs/core/components', description: 'Layout, inputs, data, charts, chat and overlays.' },
      { title: 'Forms & validation', href: '/docs/core/forms', description: 'Batched forms, Pydantic schemas and progressive POST.' },
      { title: 'Data & charts', href: '/docs/core/data', description: 'DataFrames, Plotly, DataTable, caching and SQL.' },
      { title: 'Routing & pages', href: '/docs/core/routing', description: 'Multi-page apps, navigation, URL state and 404s.' },
    ],
  },
  {
    title: 'Integrations',
    items: [
      { title: 'FastAPI embedding', href: '/docs/integrations/fastapi', description: 'get_fastapi(), mount(), routers, Depends and middleware.', badge: 'core' },
      { title: 'Auth & security', href: '/docs/integrations/auth', description: 'JWT, RBAC, API keys, OAuth and CSRF.' },
      { title: 'AI & streaming', href: '/docs/integrations/ai', description: 'Chat UI, token streaming, channels and background tasks.' },
    ],
  },
  {
    title: 'Customize & ship',
    items: [
      { title: 'Themes', href: '/docs/customize/themes', description: '20 palettes, 32 curated themes and custom tokens.' },
      { title: 'Deployment', href: '/docs/deployment', description: 'Uvicorn/Granian, Docker, storage and security defaults.' },
      { title: 'CLI reference', href: '/docs/cli', description: 'dev, run, build, db, bench, tui and more.' },
    ],
  },
  {
    title: 'Project',
    items: [
      { title: 'Community & contributing', href: '/docs/community', description: 'Report issues, share examples and help other Python developers find PyDataUI.' },
    ],
  },
  {
    title: 'Reference',
    items: [
      { title: 'API reference', href: '/docs/reference/api', description: 'Every public export by module — searchable and click-to-copy.' },
      { title: 'Cheat sheet', href: '/docs/cheat-sheet', description: 'The one-page version of everything.' },
    ],
  },
];

export const flatNav: NavItem[] = docsNav.flatMap((g) => g.items);

export function findNav(href: string): { item: NavItem; group: NavGroup; index: number } | null {
  const index = flatNav.findIndex((i) => i.href === href);
  if (index < 0) return null;
  const item = flatNav[index];
  const group = docsNav.find((g) => g.items.some((i) => i.href === href))!;
  return { item, group, index };
}
