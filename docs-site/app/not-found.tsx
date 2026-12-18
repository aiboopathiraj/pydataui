import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="hero" style={{ minHeight: 'calc(100vh - var(--header-h))', display: 'grid', placeItems: 'center' }}>
      <div className="hero-inner">
        <div className="pill">
          <span className="pill-dot" style={{ background: 'var(--rose)', boxShadow: '0 0 12px var(--rose)' }} />
          404 — page not found
        </div>
        <h1>
          This route returned <span className="grad-text">404</span>.
        </h1>
        <p className="hero-sub">
          The page moved or never existed. Try the docs, the quickstart, or search with <kbd>⌘K</kbd>.
        </p>
        <div className="hero-cta">
          <Link href="/docs" className="btn btn-primary">
            Browse the docs
          </Link>
          <Link href="/" className="btn">
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
