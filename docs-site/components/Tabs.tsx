'use client';

import { useState, type ReactNode } from 'react';

type Item = { label: string; content: ReactNode };

export function Tabs({ items, defaultIndex = 0 }: { items: Item[]; defaultIndex?: number }) {
  const [active, setActive] = useState(defaultIndex);
  return (
    <div className="tabs">
      <div className="tabs-bar" role="tablist">
        {items.map((it, i) => (
          <button
            key={it.label}
            role="tab"
            aria-selected={i === active}
            className="tab-btn"
            data-active={i === active}
            onClick={() => setActive(i)}
          >
            {it.label}
          </button>
        ))}
      </div>
      <div className="tabs-body" role="tabpanel">
        {items[active].content}
      </div>
    </div>
  );
}
