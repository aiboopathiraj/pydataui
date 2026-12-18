import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.resolve(process.cwd(), '..');

/** Read a real file from the repository at build time (snippets are never hand-copied). */
export function readSnippet(rel: string): string {
  const abs = path.resolve(repoRoot, rel);
  if (!abs.startsWith(repoRoot + path.sep)) {
    throw new Error(`Refusing to read snippet outside repo: ${rel}`);
  }
  return fs.readFileSync(abs, 'utf8');
}
