import fs from 'node:fs';
import path from 'node:path';

export type ApiExport = { name: string; path: string };
export type ApiModule = { name: string; slug: string; items: ApiExport[] };
export type ApiReference = { total: number; description: string; modules: ApiModule[] };

function slugify(moduleName: string): string {
  return moduleName.replace(/^\./, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
}

let cached: ApiReference | null = null;

/**
 * Parse the repository's existing `docs/reference/components.md` at build time
 * so the API reference page is generated from the same markdown the MkDocs
 * site used — no hand-copied export list.
 */
export function getApiReference(): ApiReference {
  if (cached) return cached;
  const file = path.resolve(process.cwd(), '..', 'docs', 'reference', 'components.md');
  const raw = fs.readFileSync(file, 'utf8');

  const modules: ApiModule[] = [];
  let current: ApiModule | null = null;
  let description = '';
  let inIntro = true;

  for (const line of raw.split(/\r?\n/)) {
    const heading = line.match(/^##\s+`([^`]+)`\s*$/);
    if (heading) {
      current = { name: heading[1], slug: slugify(heading[1]), items: [] };
      modules.push(current);
      inIntro = false;
      continue;
    }
    const row = line.match(/^\|\s*`([^`]+)`\s*\|\s*`([^`]+)`\s*\|$/);
    if (row && current) {
      current.items.push({ name: row[1], path: row[2] });
      continue;
    }
    if (inIntro && line.trim() && !line.trim().startsWith('#') && !line.trim().startsWith('**')) {
      description = description ? `${description} ${line.trim()}` : line.trim();
    }
  }

  const total = modules.reduce((sum, m) => sum + m.items.length, 0);
  cached = { total, description, modules };
  return cached;
}
