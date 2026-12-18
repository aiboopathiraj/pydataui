import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

const ICONS = { tip: Lightbulb, warn: TriangleAlert, info: Info } as const;

export function Callout({
  kind = 'info',
  title,
  children,
}: {
  kind?: keyof typeof ICONS;
  title?: string;
  children: ReactNode;
}) {
  const Icon = ICONS[kind];
  const fallback = kind === 'tip' ? 'Pro tip' : kind === 'warn' ? 'Careful' : 'Note';
  return (
    <div className="callout" data-kind={kind}>
      <Icon size={17} className="callout-icon" />
      <div>
        <span className="callout-title">{title ?? fallback}</span>
        {children}
      </div>
    </div>
  );
}
