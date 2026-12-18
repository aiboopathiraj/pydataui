'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Star } from 'lucide-react';
import { docsNav } from '@/content/nav';

export function cleanPath(p: string) {
  let out = p || '/';
  out = out.replace(/^\/pydataui(?=\/|$)/, '');
  if (out === '') out = '/';
  return out.replace(/\/+$/, '') || '/';
}

export function isActive(pathname: string, href: string) {
  const a = cleanPath(pathname);
  const b = href.replace(/\/+$/, '') || '/';
  if (b === '/docs') return a === '/docs';
  return a === b || a.startsWith(b + '/');
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {docsNav.map((g) => (
        <div className="side-group" key={g.title}>
          <div className="side-title">{g.title}</div>
          {g.items.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="side-link"
              data-active={isActive(pathname, it.href)}
              onClick={onNavigate}
            >
              {it.title}
              {it.badge && <span className="badge-new">{it.badge}</span>}
            </Link>
          ))}
        </div>
      ))}
      <a
        className="side-group"
        href="https://github.com/aiboopathiraj/pydataui"
        target="_blank"
        rel="noreferrer"
        style={{ display: 'block', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 13px', background: 'var(--bg-card)' }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 650, color: 'var(--text)' }}>
          <Star size={14} style={{ color: 'var(--amber)' }} /> Star on GitHub
        </span>
        <span style={{ display: 'block', fontSize: 12.5, color: 'var(--muted)', marginTop: 3, lineHeight: 1.5 }}>
          One click helps other Python devs find PyDataUI.
        </span>
      </a>
    </>
  );
}
