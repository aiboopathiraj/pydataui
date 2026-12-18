import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { ApiReference } from '@/components/ApiReference';
import { H2, IC, P, DocCards } from '@/components/ui';
import { getApiReference } from '@/lib/apiReference';

export const metadata: Metadata = {
  title: 'API reference',
  description:
    'Every public PyDataUI export by module — searchable, copyable import paths generated from the repository reference.',
};

const toc = [
  { id: 'how-to-import', title: 'How to import' },
  { id: 'modules', title: 'All modules & exports' },
  { id: 'keep-going', title: 'Keep going' },
];

export default function ApiReferencePage() {
  const { total, modules } = getApiReference();
  return (
    <DocsShell href="/docs/reference/api" toc={toc}>
      <P>
        Every public name exported by PyDataUI 2.26.1 — <strong>{total} exports</strong> across{' '}
        <strong>{modules.length} modules</strong>. This page is generated at build time from{' '}
        <IC>docs/reference/components.md</IC> in the repository, so it cannot drift from the package. Filter by name or
        module, then click any export to copy its import statement.
      </P>

      <H2 id="how-to-import">How to import</H2>
      <p>
        Anything in the list below can be imported directly from the top-level package. Procedural apps instead do{' '}
        <IC>import pydataui as pdu</IC> and call <IC>pdu.button()</IC>, <IC>pdu.metric()</IC>,{' '}
        <IC>pdu.line_chart()</IC> and friends — see the <Link href="/docs/cheat-sheet">cheat sheet</Link> for the
        everyday procedural names.
      </p>
      <CodeBlock
        filename="imports.py"
        code={`# Declarative components, state, auth and helpers — one flat import
from pydataui import App, State, Container, Heading, AuthManager, require_role

# Procedural apps use the pdu.* namespace
import pydataui as pdu
pdu.set_page_config(title="App", theme="zinc")`}
      />
      <Callout kind="tip" title="Click to copy">
        <p>
          Each export card copies its exact <IC>from pydataui import …</IC> line. Hover a card to see the full dotted
          path it comes from.
        </p>
      </Callout>

      <H2 id="modules">All modules &amp; exports</H2>
      <ApiReference modules={modules} total={total} />

      <H2 id="keep-going">Keep going</H2>
      <DocCards
        items={[
          {
            href: '/docs/core/components',
            title: 'Components gallery',
            desc: 'See the common layout, input, data, chart and chat components with runnable code.',
          },
          {
            href: '/docs/core/state',
            title: 'State & reactivity',
            desc: 'How session_state, State classes, actions and live values work together.',
          },
          {
            href: '/docs/cheat-sheet',
            title: 'Cheat sheet',
            desc: 'The one-page version of everything, including the procedural pdu.* API.',
          },
          {
            href: '/docs/integrations/fastapi',
            title: 'FastAPI embedding',
            desc: 'Mount PyDataUI in an existing FastAPI app and keep routers, Depends and middleware.',
          },
        ]}
      />
    </DocsShell>
  );
}
