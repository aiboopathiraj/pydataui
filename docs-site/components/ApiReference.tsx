'use client';

import { Check, Copy, Search as SearchIcon, X } from 'lucide-react';
import { useMemo, useState } from 'react';

type ApiExport = { name: string; path: string };
type ApiModule = { name: string; slug: string; items: ApiExport[] };

const COLLAPSE_AFTER = 18;

export function ApiReference({
  modules,
  total,
}: {
  modules: ApiModule[];
  total: number;
}) {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const term = query.trim().toLowerCase();

  const visible = useMemo(() => {
    return modules
      .filter((m) => moduleFilter === 'all' || m.name === moduleFilter)
      .map((m) => ({
        ...m,
        matching: term
          ? m.items.filter(
              (it) =>
                it.name.toLowerCase().includes(term) ||
                it.path.toLowerCase().includes(term) ||
                m.name.toLowerCase().includes(term),
            )
          : m.items,
      }))
      .filter((m) => m.matching.length > 0);
  }, [modules, moduleFilter, term]);

  const shownCount = visible.reduce((sum, m) => sum + m.matching.length, 0);

  async function copyImport(name: string) {
    const snippet = `from pydataui import ${name}`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(name);
      window.setTimeout(() => setCopied((v) => (v === name ? null : v)), 1400);
    } catch {
      setCopied(null);
    }
  }

  function clear() {
    setQuery('');
    setModuleFilter('all');
  }

  return (
    <div className="api-ref">
      <div className="api-toolbar">
        <div className="api-search">
          <SearchIcon size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filter ${total} exports — try auth, table, chart, dx…`}
            aria-label="Filter API exports"
            spellCheck={false}
            autoComplete="off"
          />
          {query && (
            <button type="button" className="api-clear" onClick={() => setQuery('')} aria-label="Clear filter">
              <X size={14} />
            </button>
          )}
        </div>
        <select
          className="api-select"
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          aria-label="Filter by module"
        >
          <option value="all">All modules ({modules.length})</option>
          {modules.map((m) => (
            <option key={m.name} value={m.name}>
              {m.name} ({m.items.length})
            </option>
          ))}
        </select>
      </div>

      <div className="api-stats" aria-live="polite">
        <span>
          Showing <strong>{shownCount}</strong> of {total} public exports
        </span>
        <span className="api-hint">Click any export to copy its import statement</span>
        {(term || moduleFilter !== 'all') && (
          <button type="button" className="api-reset" onClick={clear}>
            Reset filters
          </button>
        )}
      </div>

      {visible.length === 0 && (
        <div className="api-empty">
          <strong>No exports match “{query}”.</strong>
          <span>
            Try a shorter name like <code>chart</code>, <code>auth</code>, <code>cache</code> or{' '}
            <code>state</code>, or reset the filters.
          </span>
        </div>
      )}

      {visible.map((m) => {
        const isExpanded = expanded[m.slug] || Boolean(term) || moduleFilter === m.name;
        const collapsible = m.matching.length > COLLAPSE_AFTER;
        const items = collapsible && !isExpanded ? m.matching.slice(0, COLLAPSE_AFTER) : m.matching;
        return (
          <section key={m.slug} className="api-module" id={`api-${m.slug}`}>
            <header className="api-module-head">
              <span className="api-module-name">{m.name}</span>
              <span className="api-count">
                {m.matching.length} {m.matching.length === 1 ? 'export' : 'exports'}
              </span>
              <code className="api-module-path">pydataui{m.name.startsWith('.dx') ? '.dx' : m.name}</code>
            </header>
            <div className="api-grid">
              {items.map((it) => {
                const active = copied === it.name;
                return (
                  <button
                    key={it.name}
                    type="button"
                    className="api-item"
                    data-copied={active}
                    title={`Copy: from pydataui import ${it.name}`}
                    onClick={() => copyImport(it.name)}
                  >
                    <span className="api-item-name">{it.name}</span>
                    <span className="api-item-path">{it.path}</span>
                    <span className="api-item-action" aria-hidden>
                      {active ? <Check size={13} /> : <Copy size={13} />}
                    </span>
                    <span className="api-item-toast" data-visible={active}>
                      Copied
                    </span>
                  </button>
                );
              })}
            </div>
            {collapsible && !isExpanded && (
              <button
                type="button"
                className="api-more"
                onClick={() => setExpanded((e) => ({ ...e, [m.slug]: true }))}
              >
                Show all {m.matching.length} exports in {m.name}
              </button>
            )}
          </section>
        );
      })}
    </div>
  );
}
