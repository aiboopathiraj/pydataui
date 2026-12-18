import { codeToHtml } from 'shiki';
import { FileCode2 } from 'lucide-react';
import { CopyButton } from './CopyButton';

type Props = {
  code: string;
  lang?: string;
  filename?: string;
  /** Hide the header bar (used inside Tabs) */
  bare?: boolean;
};

export async function CodeBlock({ code, lang = 'python', filename, bare = false }: Props) {
  const src = code.replace(/^\n+|\n+$/g, '');
  const html = await codeToHtml(src, { lang, theme: 'github-dark-default' });
  return (
    <div className="codeblock">
      {!bare && (
        <div className="codeblock-head">
          <span className="codeblock-file">
            <FileCode2 size={13} />
            {filename ?? `snippet.${lang}`}
          </span>
          <span className="codeblock-lang">{lang}</span>
          <span className="codeblock-actions">
            <CopyButton code={src} />
          </span>
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

/** Terminal / shell snippet rendered as a bare code block. */
export async function Terminal({ code, title = 'terminal' }: { code: string; title?: string }) {
  const src = code.replace(/^\n+|\n+$/g, '');
  const html = await codeToHtml(src, { lang: 'bash', theme: 'github-dark-default' });
  return (
    <div className="codeblock">
      <div className="codeblock-head">
        <span className="codeblock-file">{title}</span>
        <span className="codeblock-actions">
          <CopyButton code={src} />
        </span>
      </div>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
