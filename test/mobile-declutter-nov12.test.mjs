import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readCss } from './read-css.mjs';
import { codeOnly, cssRules, declsFor, hasClass, readFamily } from './source.mjs';

// Nov 12, 2026 phone declutter (Mohamed: «مش عاجباني على الجوال حاسسها فوضى»): phones only, desktop untouched.
// Asserted as parsed declarations inside/outside the phone media query, wherever the rules now live.
const css = readCss(new URL('../src/app/globals.css', import.meta.url));
const reveal = codeOnly(readFamily('src/components/Reveal'));
const PHONE = 'max-width: 760px';
const phone = (sel) => declsFor(css, sel, { media: PHONE });

test('declutter rules live only inside phone media queries', () => {
  // the hiding/declutter declarations exist on phones and nowhere at desktop width
  assert.equal(phone('.hl__note')?.get('display'), 'none');
  assert.notEqual(declsFor(css, '.hl__note', { topLevel: true })?.get('display'), 'none');
  assert.ok(phone('body:has(.hl__cta) .mbar'), 'bar-wait rule is a phone rule');
  assert.equal(declsFor(css, 'body:has(.hl__cta) .mbar', { topLevel: true }), null);
});

test('bottom bar waits for the hero buttons to scroll away, without a flash', () => {
  assert.equal(phone('body:has(.hl__cta) .mbar')?.get('visibility'), 'hidden');
  assert.equal(phone('html[data-mbar-on] body:has(.hl__cta) .mbar')?.get('visibility'), 'visible');
  assert.match(reveal, /querySelector(?:<[^>]+>)?\s*\(\s*['"]\.hl__cta['"]\s*\)/);
  assert.match(reveal, /addEventListener\s*\(\s*['"]scroll['"]\s*,\s*onScroll\s*,\s*\{\s*passive:\s*true\s*\}\s*\)/);
  assert.match(reveal, /data-mbar-on/);
});

test('the helper line is hidden on phones by CSS, not removed', () => {
  assert.equal(phone('.hl__note')?.get('display'), 'none');
  assert.ok(hasClass(readFamily('src/components/Hero'), 'hl__note'));
});

test('v2: the bar glides and fades (transform + opacity), with hysteresis and a reduced-motion fallback', () => {
  const off = phone('body:has(.hl__cta) .mbar');
  assert.equal(off?.get('opacity'), '0');
  assert.match(off?.get('transition') ?? '', /transform \.4s/);
  const on = phone('html[data-mbar-on] body:has(.hl__cta) .mbar');
  assert.equal(on?.get('opacity'), '1');
  assert.match(on?.get('transition') ?? '', /cubic-bezier\(\.22,1,\.36,1\)/);
  const reduced = cssRules(css).filter((r) => (r.media ?? '').includes('prefers-reduced-motion'));
  assert.ok(reduced.some((r) => r.decls.get('transform') === 'none' && r.decls.get('translate') === 'none'),
    'reduced motion: no glide');
  assert.match(reveal, /const\s+ON_PX\s*=\s*\d+/);
  assert.match(reveal, /const\s+OFF_PX\s*=\s*\d+/);
  assert.match(reveal, /on\s*\?\s*bottom\s*<\s*OFF_PX\s*:\s*bottom\s*<\s*-ON_PX/);
});

test('v2: behind the words only the section colour, behind the video the canvas, a fade between (phones)', () => {
  const bg = phone('.hl__bg');
  assert.match(bg?.get('-webkit-mask-image') ?? bg?.get('mask-image') ?? '',
    /linear-gradient\(to top,#000 0,#000 \d+px.*transparent \d+px\)/);
  assert.equal(phone('.hl__shade')?.get('background'), 'rgba(13,10,24,.79)!important');
  assert.equal(phone('.hl__photos')?.get('opacity'), undefined, 'photos are masked, not faded as a block');
});
