import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { ThemeGrid } from '@/components/ThemeGrid';
import { H2, H3, IC, InfoCards, P, Table } from '@/components/ui';
import { palettePresets } from '@/content/themes';

export const metadata: Metadata = {
  title: 'Themes',
  description:
    'All 52 built-in PyDataUI themes: 20 shadcn palettes, 32 curated light and dark themes, live theme picker, dark mode and custom palettes.',
};

const toc = [
  { id: 'complete-example', title: 'Complete example' },
  { id: 'palettes', title: '20 shadcn palettes' },
  { id: 'curated', title: '32 curated themes' },
  { id: 'live-switching', title: 'Live switching' },
  { id: 'custom', title: 'Custom palettes' },
  { id: 'surfaces', title: 'Surface styles' },
  { id: 'reference', title: 'Theme API' },
];

export default function ThemesPage() {
  return (
    <DocsShell href="/docs/customize/themes" toc={toc}>
      <P>
        One parameter restyles the whole app. Components are built on Tailwind and shadcn/ui design tokens, so a theme
        is just a palette swap — light and dark tokens included, no CSS to write. PyDataUI ships{' '}
        <strong>52 built-in themes</strong>: 20 shadcn palettes for procedural apps and 32 curated themes for
        declarative apps, each with hand-tuned light and dark tokens.
      </P>

      <H2 id="complete-example">Complete example</H2>
      <P>
        A themeable dashboard: pick one of the 20 palettes via <IC>set_page_config(theme=...)</IC>, then let users
        switch light/dark and palettes live from the sidebar:
      </P>
      <CodeFile path="examples/docs/themes_gallery.py" />
      <P>
        Run it with <IC>python examples/docs/themes_gallery.py</IC>. The sidebar shows a persisted light/dark toggle and
        a palette picker; every metric, chart and overlay updates instantly.
      </P>

      <H2 id="palettes">20 shadcn palettes</H2>
      <P>
        Use these with <IC>pdu.set_page_config(theme=&quot;emerald&quot;, dark_mode=True)</IC> in procedural apps, or as
        the base for a custom palette dict. <IC>zinc</IC> is the default.
      </P>
      <div className="palette-grid">
        {palettePresets.map((p) => (
          <div className="palette-chip" key={p.name} title={`primary ${p.primary} · accent ${p.accent} · dark bg ${p.darkBg}`}>
            <span className="swatch-dots">
              <span className="swatch-dot" style={{ background: p.primary }} />
              <span className="swatch-dot" style={{ background: p.accent }} />
              <span className="swatch-dot" style={{ background: p.darkBg, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.28)' }} />
            </span>
            <span>{p.name}</span>
          </div>
        ))}
      </div>
      <CodeBlock
        filename="palette.py"
        code={`import pydataui as pdu

# Any of the 20 palettes, light or dark first:
pdu.set_page_config(title="Dashboard", theme="emerald", dark_mode=True)
# zinc, slate, stone, neutral, gray, emerald, green, teal, cyan, blue,
# indigo, violet, purple, fuchsia, pink, rose, red, orange, amber, yellow`}
      />

      <H2 id="curated">32 curated themes</H2>
      <P>
        Declarative apps select a curated theme by name — <IC>App(title=&quot;Data Hub&quot;, theme=&quot;arc&quot;)</IC>.
        Each theme ships a full light and dark token set, typography choices and a default mode. Click any card below to
        copy its <IC>theme=&quot;name&quot;</IC> snippet.
      </P>
      <ThemeGrid />
      <Callout kind="tip" title="Using a curated theme in procedural apps">
        <p>
          Procedural apps can use curated themes too by passing the same name:{' '}
          <IC>pdu.set_page_config(theme=&quot;linear&quot;)</IC> — palette, radii and surface style are resolved from the
          curated theme definition. Mixing <IC>pdu.*</IC> calls with a declarative <IC>App(theme=...)</IC> works the
          same way.
        </p>
      </Callout>

      <H2 id="live-switching">Live switching</H2>
      <P>
        Let users choose their own appearance at runtime. The theme picker updates the page with zero round-trips and
        persists the choice in <IC>localStorage</IC>:
      </P>
      <CodeBlock
        filename="theme_switcher.py"
        code={`with pdu.sidebar():
    pdu.title("Appearance")
    pdu.theme_toggle()                           # light / dark switch, persisted
    pdu.theme_picker()                           # full palette picker bar

# Pick specific presets instead of all of them:
pdu.theme_picker(presets=["zinc", "emerald", "violet", "linear", "vercel"], title="Theme")`}
      />

      <H2 id="custom">Custom palettes</H2>
      <P>
        Palettes are plain dicts. Override only the tokens you care about — the rest fall back to sensible defaults.
        The available keys mirror the built-in presets:
      </P>
      <CodeBlock
        filename="custom_theme.py"
        code={`pdu.set_page_config(
    title="Acme Analytics",
    theme={
        "primary": "#7c3aed",
        "primary_hover": "#6d28d9",
        "accent": "#22d3ee",
        "dark_bg": "#0b0714",
        "dark_card": "#140d24",
        "dark_border": "#2a1f45",
        "light_bg": "#faf8ff",
        "light_card": "#ffffff",
    },
)`}
      />
      <Table
        head={['Token', 'Controls']}
        rows={[
          [<IC key="a">primary / primary_hover / accent</IC>, 'Buttons, links, active nav items, focus rings, chart series'],
          [<IC key="b">dark_bg / dark_card / dark_sidebar / dark_border / dark_input</IC>, 'Dark-mode surfaces and borders'],
          [<IC key="c">dark_text / dark_muted</IC>, 'Dark-mode foreground and secondary text'],
          [<IC key="d">light_bg / light_card / light_sidebar / light_border / light_input</IC>, 'Light-mode surfaces and borders'],
          [<IC key="e">light_text / light_muted</IC>, 'Light-mode foreground and secondary text'],
        ]}
      />
      <P>
        You can also list available themes programmatically with <IC>pydataui.list_themes()</IC>, or go deeper with the{' '}
        <IC>pydataui.styling.theme</IC> module (<IC>Theme</IC>, CSS custom properties, fonts, radii).
      </P>

      <H2 id="surfaces">Surface styles</H2>
      <P>
        On top of color, curated themes carry a surface profile — you do not select these separately, they come with the
        theme:
      </P>
      <InfoCards
        items={[
          { title: 'Editorial', body: 'Serif headings with warm parchment tones: claude, perplexity.' },
          { title: 'Retro', body: 'Nostalgic print and terminal palettes: claude_retro, paperback, espresso, sunset_retro, dracula, monokai.' },
          { title: 'Modern', body: 'Clean product UI inspired by developer tools: linear, vercel, stripe, supabase, catppuccin, raycast and 12 more.' },
          { title: 'Brutalist', body: 'Neo-brutalist ink borders and flat high-contrast blocks: gitdiagram, neo_lime, neo_amber, neo_sky, cyber_neo.' },
          { title: 'Glass', body: 'Frosted translucent surfaces: aurora_glass, arc.' },
          { title: 'Dark-first & light-first', body: 'Each theme declares a default mode (linear, vercel, supabase are dark-first; arc, stripe, claude are light-first), with both variants available.' },
        ]}
      />

      <H2 id="reference">Theme API</H2>
      <Table
        head={['API', 'Description']}
        rows={[
          [<IC key="a">pdu.set_page_config(theme=&quot;zinc&quot;, dark_mode=True)</IC>, 'Set the app-wide palette and initial mode'],
          [<IC key="b">App(title=..., theme=&quot;arc&quot;)</IC>, 'Select one of the 32 curated themes for a declarative app'],
          [<IC key="c">pdu.set_page_config(theme=&#123;&quot;primary&quot;: ...&#125;)</IC>, 'Custom palette dict — override any token'],
          [<IC key="d">pdu.theme_toggle(label=...)</IC>, 'Persisted light/dark switch button'],
          [<IC key="e">pdu.theme_picker(presets=None, show_mode_toggle=True, title=&quot;Theme&quot;)</IC>, 'Live palette picker bar'],
          [<IC key="f">pydataui.list_themes()</IC>, 'List available themes from code'],
        ]}
      />
      <Callout kind="info" title="Dark mode by default">
        <p>
          The docs site you are reading defaults to dark mode, and PyDataUI components do too when{' '}
          <IC>dark_mode=True</IC> is set. Charts, overlays and toasts all read the active theme tokens, so switching
          themes never leaves mismatched widgets behind.
        </p>
      </Callout>

      <InfoCards
        items={[
          { title: 'Components gallery', body: <Link href="/docs/core/components">See every component and layout pattern →</Link> },
          { title: 'Complete example', body: <span><IC>examples/docs/themes_gallery.py</IC> in the repository</span> },
          { title: 'Production deployment', body: <Link href="/docs/deployment">Ship your themed app →</Link> },
          { title: 'Cheat sheet', body: <Link href="/docs/cheat-sheet">All theme names and APIs on one page →</Link> },
        ]}
      />
    </DocsShell>
  );
}
