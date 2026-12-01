'use client';
import { useEffect, useRef } from 'react';

/* The 3D background of a department page's purple head (Nov 29, 2026): seven translucent brand-shaped panels
   (the site's «24px 0 24px 0» corner) in a CSS 3D scene behind the text. GSAP turns them slowly and floats them;
   a gentle pointer parallax tilts the scene. Transforms only (no canvas, no WebGL). Off for «reduce motion»,
   no pointer parallax on touch, paused while the head is off screen. GSAP loads on demand after first paint. */
const PANELS = [
  // [inline-end %, top %, size px, depth z, outline?]
  [4, 6, 190, -60, 0],
  [16, 54, 110, 70, 1],
  [26, 12, 60, 140, 0],
  [34, 62, 120, -30, 1],
  [44, 18, 150, -90, 0],
  [10, 78, 70, 40, 0],
  [52, 70, 90, 90, 1],
] as const;

export default function DeptHeroFx() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    const hero = el?.parentElement;
    if (!el || !hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    let cleanup = () => {};
    import('gsap').then(({ gsap }) => {
      if (dead) return;
      const panels = Array.from(el.querySelectorAll<HTMLElement>('.dhfx__p'));
      const layer = el.querySelector<HTMLElement>('.dhfx__l');
      const ctx = gsap.context(() => {
        panels.forEach((p, i) => {
          const z = PANELS[i][3];
          gsap.set(p, { z, rotationX: 20 * ((i % 3) - 1), rotationY: 25 * (i % 2 ? 1 : -1), rotationZ: i * 14 });
          gsap.to(p, { rotationY: '+=120', rotationX: '+=60', rotationZ: '+=40', duration: 7 + i * 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true });
          gsap.to(p, { y: (i % 2 ? -1 : 1) * 26, duration: 5 + i * 0.7, ease: 'sine.inOut', repeat: -1, yoyo: true });
        });
      }, el);
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) gsap.globalTimeline.resume(); else gsap.globalTimeline.pause(); });
      io.observe(hero);
      const fine = window.matchMedia('(pointer: fine)').matches;
      const depth = [0.5, 0.9, 1.4, 0.7, 1.1, 0.6, 0.8];
      const qx = panels.map((p, i) => gsap.quickTo(p, 'x', { duration: 1.2, ease: 'power3.out' }));
      const qrx = layer ? gsap.quickTo(layer, 'rotationX', { duration: 1.2, ease: 'power3.out' }) : null;
      const qry = layer ? gsap.quickTo(layer, 'rotationY', { duration: 1.2, ease: 'power3.out' }) : null;
      const move = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width - 0.5;
        const my = (e.clientY - r.top) / r.height - 0.5;
        qx.forEach((q, i) => q(mx * 28 * depth[i]));
        qry?.(mx * 5);
        qrx?.(-my * 4);
      };
      if (fine) hero.addEventListener('pointermove', move);
      cleanup = () => { hero.removeEventListener('pointermove', move); io.disconnect(); ctx.revert(); };
    });
    return () => { dead = true; cleanup(); };
  }, []);
  return (
    <div ref={root} className="dhfx" aria-hidden="true">
      <div className="dhfx__l">
        {PANELS.map((p, i) => (
          <span key={i} className={'dhfx__p' + (p[4] ? ' is-o' : '') + (i > 3 ? ' dhfx__p--more' : '')}
            style={{ insetInlineEnd: `${p[0]}%`, top: `${p[1]}%`, width: p[2], height: p[2] }} />
        ))}
      </div>
    </div>
  );
}
