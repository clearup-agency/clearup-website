import type { ReactNode } from 'react';

/** The small yellow-square eyebrow line above a page title. */
export default function Kicker({ children }: { children: ReactNode }) {
  return <p className="kicker"><span className="sq" aria-hidden="true" />{children}</p>;
}
