'use client';

import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { curatedThemes } from '@/content/themes';

const FILTERS: { key: string; label: string }[] = [
  { key: 'all', label: 'All 32' },
  { key: 'modern', label: 'Modern' },
  { key: 'editorial', label: 'Editorial' },
  { key: 'retro', label: 'Retro' },
  { key: 'brutalist', label: 'Brutalist' },
  { key: 'glass', label: 'Glass' },
];

export function ThemeGrid() {
  const [filter, setFilter] = useState('all');
  const [copied, setCopied] = useState<string | null>(null);

  const themes = useMemo(
    () => (filter === 'all' ? curatedThemes : curatedThemes.filter((t) => t.category === filter)),
    [filter],
  );

  async function copy(name: string) {
    const snippet = `theme="${name}"`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(name);
      window.setTimeout(() => setCopied((v) => (v === name ? null : v)), 1400);
    } catch {
      setCopied(null);
    }
  }

  return (
    <>
      <div className="filter-row" role="tablist" aria-label="Filter themes by category">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className="filter-btn"
            data-active={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
        <span className="filter-hint">Click a card to copy its theme name</span>
      </div>

      <div className="theme-card-grid">
        {themes.map((t) => {
          const dark = t.mode === 'dark';
          const active = copied === t.name;
          return (
            <button
              type="button"
              className="theme-card theme-card-btn"
              key={t.name}
              title={`${t.label} — ${t.description}`}
              onClick={() => copy(t.name)}
              aria-label={`Copy theme name ${t.name}`}
            >
              <div className="theme-preview" style={{ background: dark ? t.darkBg : t.lightBg }}>
                <div className="theme-preview-dots">
                  <span className="swatch-dot" style={{ background: t.primary }} />
                  <span className="swatch-dot" style={{ background: t.accent }} />
                  <span
                    className="swatch-dot"
                    style={{ background: dark ? 'rgba(255,255,255,.24)' : 'rgba(0,0,0,.16)', boxShadow: 'none' }}
                  />
                  <span className="theme-copy-flag" data-active={active}>
                    {active ? <Check size={12} /> : <Copy size={12} />}
                    {active ? 'Copied' : t.name}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className="theme-preview-pill" style={{ background: t.primary }} />
                  <span className="theme-preview-bar" style={{ background: dark ? '#fff' : '#000' }} />
                </div>
              </div>
              <div className="theme-meta">
                <strong>{t.label}</strong>
                <small>
                  <span className="mode-dot" style={{ background: dark ? 'var(--accent)' : 'var(--amber)' }} />
                  {t.mode}-first · {t.category}
                </small>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}
