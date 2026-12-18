'use client';

import { useState } from 'react';
import { CopyButton } from './CopyButton';

const COMMANDS = {
  pip: 'pip install pydataui',
  uv: 'uv add pydataui',
  extras: 'pip install "pydataui[all]"',
} as const;

type Key = keyof typeof COMMANDS;

export function InstallCard({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<Key>('pip');
  const keys = Object.keys(COMMANDS) as Key[];
  return (
    <div className="install-card" style={compact ? { margin: '14px 0 0', maxWidth: '100%' } : undefined}>
      <div className="install-top">
        <span className="dot" style={{ background: '#ff5f57' }} />
        <span className="dot" style={{ background: '#febc2e' }} />
        <span className="dot" style={{ background: '#28c840' }} />
        <div className="install-tabs" role="tablist">
          {keys.map((k) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className="install-tab" data-active={tab === k} onClick={() => setTab(k)}>
              {k === 'pip' ? 'pip' : k === 'uv' ? 'uv' : 'all extras'}
            </button>
          ))}
        </div>
      </div>
      <div className="install-body">
        <span className="prompt">$</span>
        <code>{COMMANDS[tab]}</code>
        <CopyButton code={COMMANDS[tab]} />
      </div>
    </div>
  );
}
