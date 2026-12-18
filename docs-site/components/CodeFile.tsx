import { readSnippet } from '@/lib/snippets';
import { CodeBlock, Terminal } from './CodeBlock';

type Props = {
  /** Repository-relative path, e.g. "examples/docs/quickstart_dashboard.py" */
  path: string;
  lang?: string;
  /** Label shown in the code header; defaults to the repo path. */
  filename?: string;
  source?: boolean;
};

export async function CodeFile({ path, lang = 'python', filename, source = true }: Props) {
  const code = readSnippet(path);
  return (
    <>
      <CodeBlock code={code} lang={lang} filename={filename ?? path} />
      {source && (
        <p className="snippet-source">
          Real file in the repo: <code>{path}</code> — run it with <code>python {path}</code>.
        </p>
      )}
    </>
  );
}

export async function CodeSnippet({
  code,
  lang = 'python',
  filename,
}: {
  code: string;
  lang?: string;
  filename?: string;
}) {
  return <CodeBlock code={code} lang={lang} filename={filename} />;
}

export async function Shell({ code, title = 'terminal' }: { code: string; title?: string }) {
  return <Terminal code={code} title={title} />;
}
