import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Braces,
  Check,
  Palette,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { InstallCard } from '@/components/InstallCard';
import { GithubIcon } from '@/components/icons';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { Tabs } from '@/components/Tabs';
import { DocCards } from '@/components/ui';
import { readSnippet } from '@/lib/snippets';
import { curatedThemes, palettePresets } from '@/content/themes';

const GITHUB = 'https://github.com/aiboopathiraj/pydataui';

const AUTO_REST_TERMINAL = [
  '# State actions are real JSON endpoints — inspect them at /docs',
  '$ curl localhost:8000/api/CounterState',
  '{"count": 0}',
  '',
  '# Reads are open; mutations are CSRF-protected',
  '$ TOKEN=$(curl -sc cookies.txt localhost:8000/_pdu/csrf \\',
  '    | python3 -c "import sys,json;print(json.load(sys.stdin)[\'csrf_token\'])")\n',
  '$ curl -X POST localhost:8000/api/CounterState/increment \\',
  '    -b cookies.txt -H "X-CSRF-Token: $TOKEN"',
  '{"count": 1}',
  '',
  '# Same server, same process, your FastAPI routes too',
  '$ curl localhost:8000/api/v1/health',
  '{"status": "healthy", "jobs": 1}',
].join('\n');


const FEATURES = [
  {
    icon: Zap,
    title: 'Zero full-script re-runs',
    body: 'Streamlit re-executes your whole file on every click. PyDataUI runs a Python event handler and swaps only the changed HTML fragment via HTMX — your models and data stay in memory.',
  },
  {
    icon: Server,
    title: 'Real FastAPI underneath',
    body: 'pdu.get_fastapi() returns the actual FastAPI app. Add APIRouters, Depends(), CORS and BackgroundTasks — or mount the UI into an existing FastAPI service with pdu.mount().',
  },
  {
    icon: Braces,
    title: 'Automatic REST + Swagger',
    body: 'Eligible State actions become JSON endpoints at /api/{StateName}, documented at /docs for free. Reads are open, mutations are CSRF-protected by default.',
  },
  {
    icon: ShieldCheck,
    title: 'Auth built in',
    body: 'JWT sessions, role-based access and scoped pdu_live_… API keys using stdlib PBKDF2 and PyJWT. LoginPage, UserMenu and APIKeyManager components included.',
  },
  {
    icon: Bot,
    title: 'AI & streaming without JS',
    body: 'SSE-stream tokens, tool calls, live components and citations into a chat UI with @app.ai_stream + pdu.stream_chat. WebSocket channels and background tasks are first-class too.',
  },
  {
    icon: Palette,
    title: '52 built-in themes',
    body: '20 shadcn palettes and 32 hand-tuned curated themes with light + dark tokens, live theme picker, dark-mode toggle and custom palette dicts. No CSS required.',
  },
];

const COMPARE: { label: string; pdu: React.ReactNode; streamlit: React.ReactNode; fastapi: React.ReactNode }[] = [
  { label: 'Reactive Python UI', pdu: <Yes>Full component library</Yes>, streamlit: <Yes>Yes</Yes>, fastapi: <No>Bring your own</No> },
  { label: 'Real FastAPI app (routers, Depends, middleware)', pdu: <Yes>Same process</Yes>, streamlit: <No>No</No>, fastapi: <Yes>Yes</Yes> },
  { label: 'Automatic REST + OpenAPI/Swagger', pdu: <Yes>From State actions</Yes>, streamlit: <No>No</No>, fastapi: <No>You write routes</No> },
  { label: 'No full-script re-runs', pdu: <Yes>Fragment swaps</Yes>, streamlit: <No>Re-runs script</No>, fastapi: <span className="dim">n/a</span> },
  { label: 'Auth, RBAC & scoped API keys', pdu: <Yes>Built in</Yes>, streamlit: <No>Hand-rolled</No>, fastapi: <No>Add it yourself</No> },
  { label: 'AI SSE streaming + WebSocket channels', pdu: <Yes>Built in</Yes>, streamlit: <No>Limited</No>, fastapi: <No>DIY</No> },
  { label: 'Themes & dark mode', pdu: <Yes>52 built in</Yes>, streamlit: <No>Config only</No>, fastapi: <No>DIY</No> },
  { label: 'Deploy target', pdu: <span>Standard ASGI</span>, streamlit: <span>Streamlit runtime</span>, fastapi: <span>Standard ASGI</span> },
];

function Yes({ children }: { children: React.ReactNode }) {
  return (
    <span>
      <span className="yes">✓</span> {children}
    </span>
  );
}

function No({ children }: { children: React.ReactNode }) {
  return <span style={{ color: 'var(--muted)' }}>{children}</span>;
}

const FEATURED_THEMES = ['claude', 'linear', 'vercel', 'stripe', 'supabase', 'catppuccin', 'nordic', 'gitdiagram'];

export default async function HomePage() {
  const quickstart = readSnippet('examples/docs/quickstart_dashboard.py');

  const featureTabs = [
    {
      label: 'FastAPI embedding',
      content: (
        <>
          <p style={{ margin: '2px 4px 10px', color: 'var(--muted)', fontSize: 14 }}>
            <code className="inline-code">pdu.get_fastapi()</code> is the real FastAPI app. Your UI and API share one
            process and one memory — no CORS, no HTTP hop.
          </p>
          <CodeBlock code={readSnippet('examples/docs/fastapi_mount.py')} filename="examples/docs/fastapi_mount.py" />
        </>
      ),
    },
    {
      label: 'Auth & RBAC',
      content: (
        <>
          <p style={{ margin: '2px 4px 10px', color: 'var(--muted)', fontSize: 14 }}>
            JWT sessions, role-based pages and scoped API keys in a single file — no auth service to run.
          </p>
          <CodeBlock code={readSnippet('examples/docs/auth_quickstart.py')} filename="examples/docs/auth_quickstart.py" />
        </>
      ),
    },
    {
      label: 'AI streaming (SSE)',
      content: (
        <>
          <p style={{ margin: '2px 4px 10px', color: 'var(--muted)', fontSize: 14 }}>
            Stream tokens, agent tool calls, live components and citations into a chat UI over Server-Sent Events.
          </p>
          <CodeBlock code={readSnippet('examples/docs/ai_streaming.py')} filename="examples/docs/ai_streaming.py" />
        </>
      ),
    },
    {
      label: 'Forms + Pydantic',
      content: (
        <>
          <p style={{ margin: '2px 4px 10px', color: 'var(--muted)', fontSize: 14 }}>
            Batched forms that only sync on submit, with Pydantic <code className="inline-code">schema=</code> turned
            into inline field errors and HTML validation attributes.
          </p>
          <CodeBlock code={readSnippet('examples/docs/forms_signup.py')} filename="examples/docs/forms_signup.py" />
        </>
      ),
    },
    {
      label: 'Themes',
      content: (
        <>
          <p style={{ margin: '2px 4px 10px', color: 'var(--muted)', fontSize: 14 }}>
            Pick any of 52 built-in themes, then let users switch palettes and light/dark live.
          </p>
          <CodeBlock code={readSnippet('examples/docs/themes_gallery.py')} filename="examples/docs/themes_gallery.py" />
        </>
      ),
    },
  ];

  return (
    <main>
      {/* ============ Hero ============ */}
      <section className="hero">
        <div className="hero-inner">
          <div className="pill">
            <span className="pill-dot" />
            v2.26.1 · Native FastAPI · Python 3.9+ · MIT
          </div>
          <h1>
            Streamlit-simple Python UI.
            <br />
            <span className="grad-text">Real FastAPI underneath.</span>
          </h1>
          <p className="hero-sub">
            Write top-to-bottom Python and get a reactive web app, an automatic REST API and Swagger docs — in one
            process. No JavaScript. No full-script re-runs. No separate frontend to maintain.
          </p>
          <div className="hero-cta">
            <Link href="/docs/getting-started" className="btn btn-primary">
              Get started in 2 minutes <ArrowRight size={17} />
            </Link>
            <a href={GITHUB} className="btn" target="_blank" rel="noreferrer">
              <GithubIcon size={17} /> Star on GitHub
            </a>
          </div>
          <div className="hero-badges">
            <a href={GITHUB} target="_blank" rel="noreferrer">
              <img src="https://img.shields.io/badge/PRs-welcome-6366f1" alt="PRs welcome" />
            </a>
            <a href="https://pypi.org/project/pydataui/" target="_blank" rel="noreferrer">
              <img src="https://img.shields.io/pypi/v/pydataui" alt="PyPI version" />
            </a>
            <a href="https://pypi.org/project/pydataui/" target="_blank" rel="noreferrer">
              <img src="https://img.shields.io/pypi/dm/pydataui" alt="PyPI downloads" />
            </a>
            <img src="https://img.shields.io/pypi/pyversions/pydataui" alt="Python versions" />
            <img src="https://img.shields.io/badge/license-MIT-34d399" alt="MIT license" />
          </div>
          <InstallCard />
        </div>
      </section>

      {/* ============ The 10-second app ============ */}
      <section className="landing-section">
        <div className="split">
          <div>
            <span className="eyebrow">
              <Sparkles size={13} /> The 10-second app
            </span>
            <h2>A real dashboard in one Python file.</h2>
            <p className="lead">
              Sidebar filters, KPI metrics, charts and a reactive re-render loop. No JSX, no callbacks, no API layer,
              no state hydration code.
            </p>
            <ul className="check-list">
              <li>
                <Check size={16} /> <span>Widgets opt into <code className="inline-code">pdu.session_state</code> with <code className="inline-code">key=</code> — read values back anywhere below.</span>
              </li>
              <li>
                <Check size={16} /> <span>Moving a slider re-renders only the affected fragment through HTMX — the script never re-runs.</span>
              </li>
              <li>
                <Check size={16} /> <span>Charts accept plain lists, or pandas / Polars / Arrow / Plotly objects with <code className="inline-code">pydataui[data]</code>.</span>
              </li>
              <li>
                <Check size={16} /> <span>The same process already exposes Swagger at <code className="inline-code">/docs</code>.</span>
              </li>
            </ul>
          </div>
          <div>
            <CodeBlock code={quickstart} filename="examples/docs/quickstart_dashboard.py" />
            <p className="snippet-source">
              Run it with <code>python examples/docs/quickstart_dashboard.py</code> → open{' '}
              <code>http://127.0.0.1:8000</code>.
            </p>
          </div>
        </div>
      </section>

      {/* ============ Features ============ */}
      <section className="landing-section">
        <div className="section-head">
          <div className="section-kicker">Why developers switch</div>
          <h2>Everything Streamlit gives you. Plus everything FastAPI gives you.</h2>
          <p>
            PyDataUI is a full-stack Python framework: a Streamlit-shaped UI layer built natively on FastAPI, with auth,
            theming, streaming and deployment included.
          </p>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">
                <f.icon size={18} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ Core features, real code ============ */}
      <section className="landing-section">
        <div className="section-head">
          <div className="section-kicker">Core features, real code</div>
          <h2>Copy it. Run it. Ship it.</h2>
          <p>
            Every snippet on this site is a real file in the repository, verified against FastAPI&apos;s test client —
            not hand-written prose code.
          </p>
        </div>
        <Tabs items={featureTabs} />
        <div className="tag-row" style={{ marginTop: 18, justifyContent: 'center' }}>
          <Link href="/docs/integrations/fastapi" className="tag-pill accent">
            FastAPI embedding →
          </Link>
          <Link href="/docs/integrations/auth" className="tag-pill accent">
            Auth &amp; RBAC →
          </Link>
          <Link href="/docs/integrations/ai" className="tag-pill accent">
            AI &amp; streaming →
          </Link>
          <Link href="/docs/core/forms" className="tag-pill accent">
            Forms &amp; validation →
          </Link>
          <Link href="/docs/customize/themes" className="tag-pill accent">
            Themes →
          </Link>
        </div>
      </section>

      {/* ============ One process, three surfaces ============ */}
      <section className="landing-section">
        <div className="split top">
          <div>
            <span className="eyebrow">
              <Server size={13} /> The killer feature
            </span>
            <h2>The UI and your API are the same process, the same memory.</h2>
            <p className="lead">
              No CORS config, no HTTP hop between frontend and backend, no duplicated Pydantic models. Routes read and
              write the exact Python objects your UI renders.
            </p>
            <div className="surface-grid">
              <div className="surface-card">
                <span className="surface-tag">UI</span>
                <h4>Reactive Python UI</h4>
                <p>Server-rendered HTML with surgical HTMX fragment swaps.</p>
                <code>GET /</code>
              </div>
              <div className="surface-card">
                <span className="surface-tag">JSON</span>
                <h4>REST API</h4>
                <p>Your APIRouters and auto-generated State endpoints in one app.</p>
                <code>/api/v1/*</code>
              </div>
              <div className="surface-card">
                <span className="surface-tag">OpenAPI</span>
                <h4>Swagger docs</h4>
                <p>Interactive docs generated from your routes for free.</p>
                <code>GET /docs</code>
              </div>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: 14.5, margin: 0 }}>
              Already have a FastAPI service? Serve PyDataUI under a path instead of a separate process:{' '}
              <code className="inline-code">pdu.mount(api, pdu.get_app(), path=&quot;/ui&quot;)</code>.
            </p>
          </div>
          <div>
            <pre className="terminal-output">{AUTO_REST_TERMINAL}</pre>
            <div className="callout" data-kind="tip">
              <span className="callout-icon">
                <Check size={17} />
              </span>
              <div>
                <span className="callout-title">Tested with FastAPI&apos;s TestClient</span>
                <p>
                  Every route above is exercised in the repo&apos;s test suite — try it yourself with{' '}
                  <code className="inline-code">python examples/counter_app.py</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Themes ============ */}
      <section className="landing-section">
        <div className="section-head">
          <div className="section-kicker">Themes</div>
          <h2>52 themes. Zero CSS.</h2>
          <p>
            Components are built on Tailwind + shadcn/ui design tokens, so a theme is just a palette swap. 20 shadcn
            palettes plus 32 curated light-and-dark themes.
          </p>
        </div>

        <div className="palette-grid">
          {palettePresets.map((p) => (
            <div className="palette-chip" key={p.name}>
              <span className="swatch-dots">
                <span className="swatch-dot" style={{ background: p.primary }} />
                <span className="swatch-dot" style={{ background: p.accent }} />
                <span className="swatch-dot" style={{ background: p.darkBg, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.28)' }} />
              </span>
              {p.name}
            </div>
          ))}
        </div>

        <div className="theme-card-grid">
          {FEATURED_THEMES.map((name) => {
            const t = curatedThemes.find((c) => c.name === name)!;
            const dark = t.mode === 'dark';
            return (
              <div className="theme-card" key={t.name}>
                <div className="theme-preview" style={{ background: dark ? t.darkBg : t.lightBg }}>
                  <div className="theme-preview-dots">
                    <span className="swatch-dot" style={{ background: t.primary }} />
                    <span className="swatch-dot" style={{ background: t.accent }} />
                    <span
                      className="swatch-dot"
                      style={{ background: dark ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.14)', boxShadow: 'none' }}
                    />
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
                    {t.category} · {dark ? 'dark-first' : 'light-first'}
                  </small>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: 'center' }}>
          <Link href="/docs/customize/themes" className="btn">
            See all 52 themes <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ============ Comparison ============ */}
      <section className="landing-section">
        <div className="section-head">
          <div className="section-kicker">Honest comparison</div>
          <h2>Where PyDataUI fits</h2>
          <p>
            The sweet spot is internal tools, dashboards and AI apps that need a real API behind them. If you need a
            bespoke consumer-grade React frontend, use React — and keep FastAPI for the API.
          </p>
        </div>
        <div className="table-wrap">
          <div style={{ overflowX: 'auto' }}>
            <table className="compare" style={{ minWidth: 680 }}>
              <thead>
                <tr>
                  <th style={{ width: '34%' }}>Capability</th>
                  <th>PyDataUI</th>
                  <th>Streamlit</th>
                  <th>FastAPI + custom React</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td style={{ color: 'var(--text)' }}>{row.pdu}</td>
                    <td>{row.streamlit}</td>
                    <td>{row.fastapi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 14, margin: 0 }}>
          Streamlit remains a great fit for throwaway scripts. PyDataUI is for apps that need to stay up, stay secure
          and expose an API.{' '}
          <Link href="/docs/deployment#capabilities-limitations" style={{ color: 'var(--accent)' }}>
            Read the honest capability boundaries →
          </Link>
        </p>
      </section>

      {/* ============ Streamlit migration ============ */}
      <section className="landing-section">
        <div className="split">
          <div>
            <span className="eyebrow">
              <Radio size={13} /> Coming from Streamlit?
            </span>
            <h2>The procedural API is deliberately Streamlit-shaped.</h2>
            <p className="lead">
              Migration is mostly renaming — plus you gain a real FastAPI backend, automatic Swagger docs and no
              full-script re-runs. One habit to unlearn: widgets return components, so read values through{' '}
              <code className="inline-code">key=</code> + <code className="inline-code">pdu.session_state.get()</code>.
            </p>
            <div className="tag-row">
              <span className="tag-pill">import streamlit as st → import pydataui as pdu</span>
              <span className="tag-pill">st.sidebar() → with pdu.sidebar():</span>
              <span className="tag-pill">st.columns(3) → pdu.columns([1,1,1])</span>
              <span className="tag-pill">st.metric() → pdu.metric()</span>
              <span className="tag-pill">st.dataframe(df) → pdu.dataframe(df)</span>
              <span className="tag-pill">st.session_state[&quot;x&quot;] → pdu.session_state.get(&quot;x&quot;)</span>
              <span className="tag-pill">streamlit run app.py → python app.py</span>
            </div>
            <Link href="/docs/core/state#streamlit-migration" className="btn">
              Full conversion table <ArrowRight size={16} />
            </Link>
          </div>
          <div>
            <Tabs
              items={[
                {
                  label: 'PyDataUI',
                  content: (
                    <CodeBlock
                      filename="app.py"
                      code={`import pydataui as pdu
import pandas as pd

pdu.set_page_config(title="Telemetry", layout="wide", theme="zinc")

with pdu.sidebar():
    pdu.selectbox("Environment", ["Production", "Staging"], key="env")
    pdu.slider("Batch size", 1, 64, 16, key="batch")

env = pdu.session_state.get("env", "Production")
batch = pdu.session_state.get("batch", 16)

pdu.title("GPU Cluster Telemetry")
pdu.write(f"Environment: **{env}** with batch size **{batch}**")

c1, c2, c3 = pdu.columns([1, 1, 1])
with c1:
    pdu.metric("Active Sessions", "2,840", delta="+12.4%")
pdu.line_chart([65, 72, 80, 85])

pdu.run(port=8000)   # UI here, Swagger at /docs`}
                    />
                  ),
                },
                {
                  label: 'Streamlit (before)',
                  content: (
                    <CodeBlock
                      filename="app.py"
                      code={`import streamlit as st
import pandas as pd

st.set_page_config(title="Telemetry", layout="wide")

with st.sidebar:
    env = st.selectbox("Environment", ["Production", "Staging"])
    batch = st.slider("Batch size", 1, 64, 16)

st.title("GPU Cluster Telemetry")
st.write(f"Environment: **{env}** with batch size **{batch}**")

c1, c2, c3 = st.columns(3)
c1.metric("Active Sessions", "2,840", delta="+12.4%")
st.line_chart([65, 72, 80, 85])`}
                    />
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ============ Explore docs ============ */}
      <section className="landing-section">
        <div className="section-head">
          <div className="section-kicker">Explore the docs</div>
          <h2>Start where your problem is</h2>
          <p>Code-heavy guides, real example files and a one-page cheat sheet. Everything is built from tested code.</p>
        </div>
        <DocCards
          items={[
            { href: '/docs/getting-started', title: 'Quickstart', desc: 'Install, write your first app, run it in under two minutes.' },
            { href: '/docs/core/state', title: 'State & reactivity', desc: 'session_state, pdu.state, @s.action, fragments, channels and URL state.' },
            { href: '/docs/core/components', title: 'Components', desc: 'Layout, inputs, data, charts, chat and overlays — the whole library.' },
            { href: '/docs/integrations/fastapi', title: 'FastAPI embedding', desc: 'get_fastapi(), mount(), APIRouter, Depends() and shared memory.' },
            { href: '/docs/integrations/auth', title: 'Auth & security', desc: 'JWT sessions, RBAC, scoped pdu_live_ API keys and CSRF.' },
            { href: '/docs/integrations/ai', title: 'AI & streaming', desc: 'SSE copilots, background tasks and WebSocket channels.' },
            { href: '/docs/customize/themes', title: 'Themes', desc: 'All 20 shadcn palettes, 32 curated themes and custom tokens.' },
            { href: '/docs/cheat-sheet', title: 'Cheat sheet', desc: 'The entire framework on one page for quick reference.' },
          ]}
        />
      </section>

      {/* ============ Final CTA ============ */}
      <section className="landing-section">
        <div className="cta-band">
          <div className="pill" style={{ marginBottom: 16 }}>
            <Star size={13} style={{ color: 'var(--amber)' }} /> Open source · MIT · v2.26.1
          </div>
          <h2>Stop writing JavaScript for internal tools.</h2>
          <p>
            Install PyDataUI, write Python, ship a real FastAPI app with a UI that feels like a modern React product.
            If it saves you time, a GitHub star helps other Python devs find it.
          </p>
          <div className="cta-actions" style={{ marginBottom: 22 }}>
            <Link href="/docs/getting-started" className="btn btn-primary">
              Read the quickstart <ArrowRight size={17} />
            </Link>
            <a href={GITHUB} className="btn" target="_blank" rel="noreferrer">
              <Star size={16} /> Star on GitHub
            </a>
            <a href="https://pypi.org/project/pydataui/" className="btn" target="_blank" rel="noreferrer">
              <BookOpen size={16} /> View on PyPI
            </a>
          </div>
          <InstallCard compact />
        </div>
      </section>
    </main>
  );
}
