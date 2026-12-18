import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { H2, H3, IC, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'CLI reference',
  description:
    'PyDataUI command line reference: pydataui new, dev, run, tui, build, db, bench, generate, add, desktop, mobile, check.',
};

const toc = [
  { id: 'overview', title: 'Command overview' },
  { id: 'new', title: 'pydataui new' },
  { id: 'dev', title: 'pydataui dev' },
  { id: 'run', title: 'pydataui run' },
  { id: 'tui', title: 'pydataui tui' },
  { id: 'build', title: 'pydataui build' },
  { id: 'db', title: 'pydataui db' },
  { id: 'bench', title: 'pydataui bench' },
  { id: 'generate-add', title: 'generate & add' },
  { id: 'desktop-mobile', title: 'desktop & mobile' },
  { id: 'utility', title: 'check, version, docs' },
];

export default function CliPage() {
  return (
    <DocsShell href="/docs/cli" toc={toc}>
      <P>
        The <IC>pydataui</IC> command is installed with the package. It handles project scaffolding, development reload,
        production serving, terminal dashboards, static builds, database migrations, benchmarking, asset generation and
        optional desktop/mobile shells. Every command reads the current directory by default and takes an optional app
        file (default <IC>app.py</IC>).
      </P>

      <H2 id="overview">Command overview</H2>
      <Table
        head={['Command', 'What it does']}
        rows={[
          [<IC key="a">pydataui new &lt;name&gt; --template &lt;t&gt;</IC>, 'Scaffold a new project from a template'],
          [<IC key="b">pydataui dev [file]</IC>, 'Development server with optional auto-reload'],
          [<IC key="c">pydataui run [file]</IC>, 'Production server, workers, sharing, desktop/TUI modes'],
          [<IC key="d">pydataui tui [file]</IC>, 'Run the app as a Rich terminal dashboard'],
          [<IC key="e">pydataui build [file]</IC>, 'Build static assets, CSS, HTML export, Docker bundle'],
          [<IC key="f">pydataui db migrate [file]</IC>, 'Create tables and apply additive column migrations'],
          [<IC key="g">pydataui bench [file]</IC>, 'Concurrency, latency, memory and session benchmark'],
          [<IC key="h">pydataui generate key</IC>, 'Generate a production API key'],
          [<IC key="i">pydataui add &lt;component&gt;</IC>, 'Add shadcn components or scaffold a JS island'],
          [<IC key="j">pydataui desktop … / mobile …</IC>, 'Scaffold, run and build native shells'],
          [<IC key="k">pydataui check / version / docs</IC>, 'Validate routes, print version, open docs'],
        ]}
      />
      <CodeBlock lang="bash" filename="terminal" code={'pydataui --help\npydataui <command> --help      # exact flags for any subcommand'} />

      <H2 id="new">pydataui new</H2>
      <P>Scaffold a ready-to-run project directory from one of six templates:</P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui new analytics --template dashboard
cd analytics && python app.py

# Templates: basic, dashboard, crud, ml-dashboard, data-pipeline, auth
pydataui new portal --template auth`}
      />
      <Table
        head={['Template', 'Best for']}
        rows={[
          [<IC key="a">basic</IC>, 'Minimal starter app to build on'],
          [<IC key="b">dashboard</IC>, 'KPI metrics, charts and sidebar filters'],
          [<IC key="c">crud</IC>, 'Create / read / update / delete data screens'],
          [<IC key="d">ml-dashboard</IC>, 'Model metrics, data-science components and evaluation views'],
          [<IC key="e">data-pipeline</IC>, 'Pipeline status, jobs and long-running work'],
          [<IC key="f">auth</IC>, 'Login, protected routes and roles wired up'],
        ]}
      />

      <H2 id="dev">pydataui dev</H2>
      <P>Start the development server with optional auto-reload or the in-browser mobile simulator:</P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui dev app.py --reload                 # reload on save
pydataui dev app.py --port 9000 --host 0.0.0.0
pydataui dev app.py --mobile-preview         # phone simulator with live reload + QR code`}
      />
      <Table
        head={['Flag', 'Default', 'Description']}
        rows={[
          [<IC key="a">--host</IC>, '127.0.0.1', 'Interface to bind'],
          [<IC key="b">--port</IC>, '8000', 'Port to listen on'],
          [<IC key="c">--reload</IC>, 'off', 'Restart the server when code changes'],
          [<IC key="d">--mobile-preview</IC>, 'off', 'Launch in-browser mobile device simulator with live reload and QR code'],
        ]}
      />

      <H2 id="run">pydataui run</H2>
      <P>Run the app for real users — with worker processes, a public tunnel, or an alternate surface:</P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui run app.py --port 8000 --workers 4
pydataui run app.py --share                  # public HTTPS tunnel link (needs pydataui[tunnel])
pydataui run app.py --tui                    # interactive terminal UI instead of a web server
pydataui run app.py --desktop                # native desktop window
pydataui run app.py --mobile-preview`}
      />
      <Table
        head={['Flag', 'Default', 'Description']}
        rows={[
          [<IC key="a">--host</IC>, '0.0.0.0', 'Interface to bind'],
          [<IC key="b">--port</IC>, '8000', 'Port to listen on'],
          [<IC key="c">--workers</IC>, '1', 'Number of worker processes (configure shared storage — see Deployment)'],
          [<IC key="d">--share</IC>, 'off', 'Create a public port-forwarding tunnel'],
          [<IC key="e">--desktop</IC>, 'off', 'Launch in a native desktop window'],
          [<IC key="f">--mobile-preview</IC>, 'off', 'Launch the in-browser mobile simulator'],
          [<IC key="g">--tui</IC>, 'off', 'Launch the interactive terminal UI'],
        ]}
      />

      <H2 id="tui">pydataui tui</H2>
      <P>
        Render the dashboard in a terminal via a Rich TUI — useful over SSH, on GPU boxes, or in CI screenshots:
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui tui app.py --once                 # render once to stdout and exit
pydataui tui app.py --refresh 2.0          # refresh every 2 seconds
pydataui tui app.py -i                     # interactive prompt mode for inputs
pydataui tui app.py --watch                # passive auto-refresh loop`}
      />

      <H2 id="build">pydataui build</H2>
      <P>Compile assets, export static pages or produce a deployable bundle:</P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui build app.py --css-only                       # compile purged static/app.css
pydataui build app.py --css-out public/app.css         # custom CSS output path
pydataui build app.py --export --output dist           # export @static_page routes + sitemap/robots
pydataui build app.py --output dist                    # full build bundle`}
      />
      <Table
        head={['Flag', 'Default', 'Description']}
        rows={[
          [<IC key="a">--output</IC>, 'dist', 'Output directory'],
          [<IC key="b">--css-only</IC>, 'off', 'Compile purged static CSS without the full bundle'],
          [<IC key="c">--css-out</IC>, 'static/app.css', 'Where compiled CSS is written'],
          [<IC key="d">--export</IC>, 'off', 'Export @static_page HTML routes, sitemap, robots.txt and assets'],
        ]}
      />

      <H2 id="db">pydataui db</H2>
      <P>
        Manage tables for declarative <IC>pdu.Model</IC> database models. Migrations are additive and idempotent:
      </P>
      <CodeBlock lang="bash" filename="terminal" code={'pydataui db migrate app.py       # create missing tables, apply additive column migrations'} />

      <H2 id="bench">pydataui bench</H2>
      <P>Measure concurrency, latency, memory and session isolation on your own app:</P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui bench app.py -n 200 -c 25                    # 200 requests, 25 concurrent
pydataui bench app.py --path /api/health --json       # machine-readable report
pydataui bench app.py -n 500 -c 50 --fail-p95-ms 250  # CI gate: exit non-zero over threshold`}
      />
      <Table
        head={['Flag', 'Default', 'Description']}
        rows={[
          [<IC key="a">--path</IC>, '/', 'Route path to benchmark'],
          [<IC key="b">-n, --requests</IC>, '100', 'Total concurrent requests'],
          [<IC key="c">-c, --concurrency</IC>, '10', 'Maximum concurrent workers'],
          [<IC key="d">--json</IC>, 'off', 'Print a JSON report'],
          [<IC key="e">--fail-p95-ms</IC>, 'none', 'Exit non-zero if p95 latency exceeds this threshold'],
        ]}
      />

      <H2 id="generate-add">generate &amp; add</H2>
      <P>
        <IC>generate key</IC> prints a production-grade API key; <IC>add</IC> brings shadcn/ui components or a
        React/Vite island into your project:
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui generate key                       # generate a production API key
pydataui add button                        # add a shadcn component (default folder components/shadcn)
pydataui add island ChartIsland            # scaffold a React/Vite island
pydataui add button --dir ui/shadcn        # custom destination folder`}
      />

      <H2 id="desktop-mobile">desktop &amp; mobile</H2>
      <P>
        Optional native shells around the same FastAPI backend — Tauri 2.0 for desktop, Tauri/Capacitor for mobile:
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui desktop init                      # scaffold Tauri desktop shell
pydataui desktop dev                       # desktop dev window with live backend
pydataui desktop build                     # production native installers

pydataui mobile preview                    # in-browser simulator + QR code
pydataui mobile init                       # scaffold mobile shell
pydataui mobile dev                        # run in simulator or on a device
pydataui mobile build                      # release APK / mobile packages (no IDE required)
pydataui mobile install                    # install built app directly on a device`}
      />
      <Callout kind="info" title="These are extras">
        <p>
          If you only need the web UI, ignore this section entirely. See{' '}
          <Link href="/docs/deployment#surfaces">Other surfaces</Link> for when packaging is worth it.
        </p>
      </Callout>

      <H2 id="utility">check, version, docs</H2>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui check app.py                      # validate app syntax and routes
pydataui version                           # print installed PyDataUI version
pydataui docs                              # open documentation in the browser`}
      />
      <Callout kind="tip" title="Making a change to the CLI?">
        <p>
          This page mirrors the argparse definitions in <IC>pydataui/cli/main.py</IC>. Run{' '}
          <IC>pydataui &lt;command&gt; --help</IC> for the exact flags installed in your environment.
        </p>
      </Callout>
    </DocsShell>
  );
}
