'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FileText, Search as SearchIcon, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { searchIndex } from '@/content/search';

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return searchIndex;
    const words = term.split(/\s+/);
    return searchIndex
      .map((e) => {
        const hay = `${e.title} ${e.section} ${e.keywords}`.toLowerCase();
        const score = words.reduce((acc, w) => acc + (hay.includes(w) ? (e.title.toLowerCase().includes(w) ? 3 : 1) : 0), 0);
        return { e, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.e);
  }, [q]);

  useEffect(() => {
    if (open) {
      setQ('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => Math.min(results.length - 1, s + 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => Math.max(0, s - 1));
      }
      if (e.key === 'Enter' && results[selected]) {
        e.preventDefault();
        onClose();
        router.push(results[selected].href);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, selected, onClose, router]);

  if (!open) return null;

  const grouped: { section: string; items: typeof results }[] = [];
  for (const r of results) {
    const g = grouped.find((x) => x.section === r.section);
    if (g) g.items.push(r);
    else grouped.push({ section: r.section, items: [r] });
  }

  let flatIndex = -1;

  return (
    <div className="search-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search-modal" role="dialog" aria-label="Search documentation">
        <div className="search-input-row">
          <SearchIcon size={18} style={{ color: 'var(--muted)' }} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSelected(0);
            }}
            placeholder="Search docs…  (e.g. state, auth, mount, themes)"
            aria-label="Search query"
          />
          <button type="button" className="icon-btn" style={{ height: 28, minWidth: 28 }} onClick={onClose} aria-label="Close search">
            <X size={14} />
          </button>
        </div>
        <div className="search-results">
          {results.length === 0 && <div className="search-empty">No results for “{q}”. Try “state”, “auth”, “themes” or “mount”.</div>}
          {grouped.map((g) => (
            <div key={g.section}>
              <div className="search-group">{g.section}</div>
              {g.items.map((r) => {
                flatIndex += 1;
                const idx = flatIndex;
                return (
                  <Link
                    key={r.href + r.title}
                    href={r.href}
                    className="search-item"
                    data-selected={idx === selected}
                    onMouseEnter={() => setSelected(idx)}
                    onClick={onClose}
                  >
                    <FileText size={15} style={{ color: 'var(--faint)' }} />
                    <span>{r.title}</span>
                    <small>{r.section}</small>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
