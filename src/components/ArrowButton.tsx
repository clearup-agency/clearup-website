import type { ReactNode } from 'react';
import { Arrow } from './Mark';

/** The site's call-to-action link: label + the up-right arrow in its round icon. One component for every «btn»
 *  with an arrow (Dec 7, 2026): `size` and `tone` map to the existing `btn--*` modifiers, `className` adds a
 *  page-specific hook (e.g. `pj__book`). */
export default function ArrowButton({ href, size, tone, className, children }: { href: string; size?: 'sm' | 'lg'; tone?: 'light' | 'line'; className?: string; children: ReactNode }) {
  const cls = ['btn', size && `btn--${size}`, tone && `btn--${tone}`, className].filter(Boolean).join(' ');
  return (
    <a className={cls} href={href}>
      {children}
      <span className="btn__ic"><Arrow /></span>
    </a>
  );
}
