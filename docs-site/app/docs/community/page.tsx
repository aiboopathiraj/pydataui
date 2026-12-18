import type { Metadata } from 'next';
import { DocsShell } from '@/components/DocsShell';
import { CodeBlock } from '@/components/CodeBlock';
import { Callout } from '@/components/Callout';
import { H2, IC, P, DocCards } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Community & contributing',
  description:
    'How to contribute to PyDataUI: open issues with runnable examples, fix docs, add examples, and help other Python developers find the project.',
};

const toc = [
  { id: 'ways-to-help', title: 'Ways to help' },
  { id: 'docs-bug', title: 'Found a docs bug?' },
  { id: 'star', title: 'Star the project' },
  { id: 'writes-talks', title: 'Writes & talks' },
];

const REPO = 'https://github.com/aiboopathiraj/pydataui';

export default function CommunityPage() {
  return (
    <DocsShell href="/docs/community" toc={toc}>
      <P>
        PyDataUI is open source under the MIT license. Issues, examples and docs improvements are all welcome — the
        fastest way to help is to open an issue with a minimal runnable example, or fix a doc page that confused you.
      </P>

      <H2 id="ways-to-help">Ways to help</H2>
      <DocCards
        items={[
          {
            href: `${REPO}/issues`,
            title: 'Report a bug or idea',
            desc: 'Attach a minimal app.py and what you expected to see. Repro first, fix second.',
          },
          {
            href: `${REPO}/blob/main/CONTRIBUTING.md`,
            title: 'Read the contributing guide',
            desc: 'Dev setup, test commands and pull-request expectations.',
          },
          {
            href: `${REPO}/tree/main/examples`,
            title: 'Share an example',
            desc: 'Dashboards, AI chat, FastAPI mounting, CRUD and SaaS skeletons live in examples/. PRs welcome.',
          },
          {
            href: `${REPO}/blob/main/CODE_OF_CONDUCT.md`,
            title: 'Code of conduct',
            desc: 'The rules that keep the project friendly for every contributor.',
          },
        ]}
      />
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`git clone https://github.com/aiboopathiraj/pydataui.git
cd pydataui
pip install -e ".[all]"
pytest                          # run the suite before opening a PR`}
      />

      <H2 id="docs-bug">Found a docs bug?</H2>
      <P>
        Docs fixes are code fixes. This site lives in <IC>docs-site/</IC> and pulls the Python examples from{' '}
        <IC>examples/</IC>, so every snippet is a real tested file. Edit the page, run <IC>npm run build</IC> inside{' '}
        <IC>docs-site</IC>, and open a PR — or just open an issue if you would rather flag it.
      </P>
      <Callout kind="tip" title="Good first issues">
        <p>
          Small, well-scoped fixes — a confusing paragraph, a missing example, a typo in a code block — are the easiest
          way to get your first PR merged.
        </p>
      </Callout>

      <H2 id="star">Star the project</H2>
      <P>
        If PyDataUI saved you a frontend rewrite, a ⭐ on GitHub genuinely helps other Python developers discover it.
      </P>
      <div className="tag-row">
        <a className="btn primary" href={REPO} target="_blank" rel="noreferrer">
          ⭐ Star on GitHub
        </a>
        <a className="btn" href="https://pypi.org/project/pydataui/" target="_blank" rel="noreferrer">
          View on PyPI
        </a>
      </div>

      <H2 id="writes-talks">Writes &amp; talks</H2>
      <P>
        Comparisons, release notes and migration write-ups are published on{' '}
        <a href="https://medium.com/@rajboopathiking" target="_blank" rel="noreferrer">
          Medium
        </a>
        . Built something with PyDataUI — a dashboard, an internal tool, an AI agent chat? Open a discussion on GitHub
        or tag it <IC>#pydataui</IC> so it can be featured.
      </P>
    </DocsShell>
  );
}
