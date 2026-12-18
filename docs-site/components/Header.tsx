'use client';

import Link from 'next/link';
import { Menu, Search as SearchIcon, Star, X } from 'lucide-react';
import { GithubIcon } from './icons';
import { useEffect, useState } from 'react';
import { SearchModal } from './Search';
import { SidebarNav } from './Sidebar';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label="Open navigation"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={17} />
          </button>
          <Link href="/" className="brand">
            <span className="brand-mark">P</span>
            <span>PyDataUI</span>
            <span className="brand-ver">v2.26</span>
          </Link>
          <nav className="top-nav" aria-label="Primary">
            <Link href="/docs">Docs</Link>
            <Link href="/docs/getting-started">Quickstart</Link>
            <Link href="/docs/core/components">Components</Link>
            <Link href="/docs/integrations/fastapi">FastAPI</Link>
          </nav>
          <div className="header-spacer" />
          <div className="header-actions">
            <button type="button" className="icon-btn search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search docs">
              <SearchIcon size={15} />
              <span className="search-label">Search docs</span>
              <kbd>⌘K</kbd>
            </button>
            <a className="icon-btn" href="https://github.com/aiboopathiraj/pydataui" target="_blank" rel="noreferrer" aria-label="GitHub repository">
              <GithubIcon size={16} />
            </a>
            <a className="star-btn" href="https://github.com/aiboopathiraj/pydataui" target="_blank" rel="noreferrer">
              <Star size={14} /> Star
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      {drawerOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} />
          <aside className="drawer" aria-label="Docs navigation">
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
              <button type="button" className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close navigation">
                <X size={16} />
              </button>
            </div>
            <SidebarNav onNavigate={() => setDrawerOpen(false)} />
          </aside>
        </>
      )}
    </>
  );
}
