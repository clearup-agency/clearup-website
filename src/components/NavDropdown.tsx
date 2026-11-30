'use client';
import { useEffect, useId, useRef, useState } from 'react';

/** A menu item that is a page with its own sub-pages («القطاعات», «الحلول»): the word opens the page, and only the
 *  arrow next to it opens the list of sub-pages (Mohamed, Nov 30, 2026). Closes on a click outside, Escape, or
 *  when focus leaves the item. */
export default function NavDropdown({ href, label, current, kids, lang }: {
  href: string; label: string; current?: boolean; kids: { href: string; label: string }[]; lang: string;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <span ref={box} className={'nav__item nav__item--dd' + (open ? ' is-open' : '')}
      onBlur={(e) => { if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <a href={href} aria-current={current ? 'page' : undefined}>{label}</a>
      <button ref={btn} type="button" className="nav__caret" aria-expanded={open} aria-controls={id}
        aria-label={lang === 'ar' ? `صفحات ${label}` : `${label} pages`} onClick={() => setOpen((o) => !o)}>
        <span aria-hidden="true">▾</span>
      </button>
      <span className="nav__dd" id={id}>{kids.map((k) => <a key={k.href} href={k.href} onClick={() => setOpen(false)}>{k.label}</a>)}</span>
    </span>
  );
}
