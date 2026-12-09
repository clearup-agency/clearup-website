'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { Arrow } from './Mark';

export type NavKid = { href: string; label: string; line?: string; kids?: NavKid[] };

/** A menu item that is a page with its own sub-pages («القطاعات», «الخدمات»): the word opens the page, and the arrow
 *  next to it opens the list of sub-pages (Mohamed, Nov 30, 2026). On a computer the list also opens when the pointer
 *  rests on the item (a short delay, so passing over it does nothing) — Dec 7, 2026, approved board 6. Closes on a
 *  click outside, Escape, or when focus leaves the item.
 *  A sub-page with its own list (the six departments under «التحول بالذكاء الاصطناعي») turns the list into a wide
 *  panel: that service with its departments (number + one line each), the other services, and a dark «لا تعرف من أين
 *  تبدأ؟» card. */
export default function NavDropdown({ href, label, current, kids, lang, promo, more }: {
  more?: string; href: string; label: string; current?: boolean; kids: NavKid[]; lang: string;
  promo?: { title: string; text: string; href: string; cta: string };
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const hover = (on: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(on), on ? 140 : 260);
  };
  const mega = kids.find((k) => k.kids?.length);
  const ar = lang === 'ar';
  return (
    <span ref={box} className={'nav__item nav__item--dd' + (mega ? ' nav__item--mega' : '') + (open ? ' is-open' : '')}
      onPointerEnter={hover(true)} onPointerLeave={hover(false)}
      onBlur={(e) => { if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <a href={href} aria-current={current ? 'page' : undefined}>{label}</a>
      <button ref={btn} type="button" className="nav__caret" aria-expanded={open} aria-controls={id}
        aria-label={ar ? `صفحات ${label}` : `${label} pages`} onClick={() => { window.clearTimeout(timer.current); setOpen((o) => !o); }}>
        <span aria-hidden="true">▾</span>
      </button>
      {mega ? (
        <span className="nav__dd nav__mega" id={id}>
          <span className="nav__mega-in">
            <span className="nav__mega-main">
              <a className="nav__mega-h" href={mega.href} onClick={() => setOpen(false)}>{mega.label}<Arrow /></a>
              <span className="nav__mega-depts">
                {mega.kids!.map((k, i) => (
                  <a key={k.href} href={k.href} onClick={() => setOpen(false)}>
                    <b className="num">{String(i + 1).padStart(2, '0')}</b>
                    <span><strong>{k.label}</strong>{k.line && <small>{k.line}</small>}</span>
                  </a>
                ))}
              </span>
            </span>
            <span className="nav__mega-side">
              <span className="nav__mega-k">{more || (ar ? 'خدمات أخرى' : 'Other services')}</span>
              {kids.filter((k) => k !== mega).map((k) => <a key={k.href} href={k.href} onClick={() => setOpen(false)}>{k.label}</a>)}
              {promo && (
                <a className="nav__mega-promo" href={promo.href} onClick={() => setOpen(false)}>
                  <strong>{promo.title}</strong>
                  <small>{promo.text}</small>
                  <span className="link">{promo.cta}<Arrow /></span>
                </a>
              )}
            </span>
          </span>
        </span>
      ) : (
        <span className="nav__dd" id={id}>{kids.map((k) => <a key={k.href} href={k.href} onClick={() => setOpen(false)}>{k.label}</a>)}</span>
      )}
    </span>
  );
}
