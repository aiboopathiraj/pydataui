import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { findNav, flatNav } from '@/content/nav';
import { SidebarNav } from './Sidebar';
import { Toc, type TocItem } from './Toc';

type Props = {
  /** Nav href of this page, e.g. "/docs/core/state" */
  href: string;
  toc: TocItem[];
  children: ReactNode;
};

export function DocsShell({ href, toc, children }: Props) {
  const nav = findNav(href);
  if (!nav) throw new Error(`Unknown docs nav href: ${href}`);
  const prev = nav.index > 0 ? flatNav[nav.index - 1] : null;
  const next = nav.index < flatNav.length - 1 ? flatNav[nav.index + 1] : null;

  return (
    <div className="docs-shell">
      <aside className="sidebar" aria-label="Docs navigation">
        <SidebarNav />
      </aside>
      <div className="docs-main">
        <article className="article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/docs">Docs</Link>
            <ChevronRight size={12} />
            <span>{nav.group.title}</span>
            <ChevronRight size={12} />
            <span>{nav.item.title}</span>
          </nav>
          <header className="article-head">
            <h1>{nav.item.title}</h1>
            <p>{nav.item.description}</p>
          </header>
          <div className="prose">{children}</div>

          <nav className="prevnext" aria-label="Page navigation">
            {prev ? (
              <Link className="pn-link prev" href={prev.href}>
                <small>← Previous</small>
                <strong>{prev.title}</strong>
              </Link>
            ) : (
              <span className="pn-placeholder" />
            )}
            {next ? (
              <Link className="pn-link next" href={next.href}>
                <small>Next →</small>
                <strong>{next.title}</strong>
              </Link>
            ) : (
              <span className="pn-placeholder" />
            )}
          </nav>

          <div className="doc-footer">
            <span>
              Found a problem?{' '}
              <a href="https://github.com/aiboopathiraj/pydataui/tree/main/docs-site" target="_blank" rel="noreferrer">
                Edit this page on GitHub
              </a>
              .
            </span>
            <a href="#top">Back to top ↑</a>
          </div>
        </article>
        <Toc items={toc} />
      </div>
    </div>
  );
}
