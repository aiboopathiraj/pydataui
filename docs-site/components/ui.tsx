import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id}>
      {children}
      <a href={`#${id}`} className="anchor" aria-label="Permalink">
        #
      </a>
    </h2>
  );
}

export function H3({ id, children }: { id: string; children: ReactNode }) {
  return <h3 id={id}>{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

export function IC({ children }: { children: ReactNode }) {
  return <code className="inline-code">{children}</code>;
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="steps">{children}</ol>;
}

export type DocCardItem = { href: string; title: string; desc: string };

export function DocCards({ items }: { items: DocCardItem[] }) {
  return (
    <div className="doc-cards">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className="doc-card">
          <strong>
            {it.title}
            <ArrowRight size={14} className="arrow" />
          </strong>
          <span>{it.desc}</span>
        </Link>
      ))}
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="compare-wrap">
      <table className="compare">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function InfoCards({ items, cols = 2 }: { items: { title: string; body: ReactNode }[]; cols?: 2 | 3 }) {
  const style = cols === 3 ? { gridTemplateColumns: 'repeat(3, 1fr)' } : undefined;
  return (
    <div className="info-cards" style={style}>
      {items.map((it) => (
        <div className="info-card" key={it.title}>
          <strong>{it.title}</strong>
          <span>{it.body}</span>
        </div>
      ))}
    </div>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
