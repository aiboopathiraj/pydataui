import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import { Header } from '@/components/Header';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-jb', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'PyDataUI — Streamlit-simple Python UI on real FastAPI',
    template: '%s · PyDataUI',
  },
  description:
    'PyDataUI is a Streamlit-like Python UI layer built natively into FastAPI. Write pure Python, get reactive web apps, automatic REST APIs and Swagger docs — zero JavaScript required.',
  metadataBase: new URL('https://aiboopathiraj.github.io/pydataui/'),
  keywords: [
    'PyDataUI',
    'Python UI framework',
    'Streamlit alternative',
    'FastAPI UI',
    'Python dashboard',
    'data app framework',
    'reactive Python',
    'zero JavaScript',
  ],
  authors: [{ name: 'PyDataUI contributors', url: 'https://github.com/aiboopathiraj/pydataui' }],
  openGraph: {
    title: 'PyDataUI — Streamlit-simple Python UI on real FastAPI',
    description: 'Write pure Python, get reactive web apps + automatic REST APIs. Zero JavaScript required.',
    url: 'https://aiboopathiraj.github.io/pydataui/',
    siteName: 'PyDataUI',
    type: 'website',
    images: [
      {
        url: 'https://aiboopathiraj.github.io/pydataui/og.png',
        width: 1200,
        height: 630,
        alt: 'PyDataUI — Streamlit-simple Python UI on real FastAPI, with a Python snippet',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PyDataUI — Streamlit-simple Python UI on real FastAPI',
    description: 'Write pure Python, get reactive web apps + automatic REST APIs. Zero JavaScript required.',
    images: ['https://aiboopathiraj.github.io/pydataui/og.png'],
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('pdu-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div id="top" />
        <Header />
        {children}
        <footer className="site-footer">
          <div className="footer-inner">
            <div>
              <strong style={{ color: 'var(--text)' }}>PyDataUI</strong> — Streamlit-simple Python UI on real FastAPI.
              <br />
              MIT licensed · docs built with Next.js, statically exported for GitHub Pages.
            </div>
            <div className="footer-links">
              <Link href="/docs">Docs</Link>
              <Link href="/docs/getting-started">Quickstart</Link>
              <Link href="/docs/reference/api">API reference</Link>
              <Link href="/docs/cheat-sheet">Cheat sheet</Link>
              <Link href="/docs/community">Community</Link>
              <a href="https://github.com/aiboopathiraj/pydataui" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://pypi.org/project/pydataui/" target="_blank" rel="noreferrer">PyPI</a>
              <a href="https://github.com/aiboopathiraj/pydataui/issues" target="_blank" rel="noreferrer">Issues</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
