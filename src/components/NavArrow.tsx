'use client';
import { useEffect, useRef, useState } from 'react';

/** The small arrow beside a nav word: a click opens or closes that item's dropdown (the word itself stays a normal link). */
export default function NavArrow({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const item = ref.current?.closest('.nav__item');
    item?.toggleAttribute('data-open', open);
    if (!open) return;
    const away = (e: Event) => { if (item && !item.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); ref.current?.focus(); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <button ref={ref} type="button" className="nav__arrow" aria-label={label} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
      <span aria-hidden="true">▾</span>
    </button>
  );
}
