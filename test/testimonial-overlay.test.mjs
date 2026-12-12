import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readCss } from './read-css.mjs';
import { cssRules, declsFor, hasClass, readFamily } from './source.mjs';

// Nov 9, 2026 — Mohamed: on a phone the testimonial video card filled the whole screen, so the «عملاؤنا يحكون»
// heading was never on screen with it. The name/role/line now sit over the bottom of the video, and the phone card is smaller.
const css = readCss(new URL('../src/app/globals.css', import.meta.url));
const proof = readFamily('src/components/pages/Proof', 'src/components/pages/TestimonialCard');

test('testimonial card: client info is an overlay on the bottom of the video', () => {
  assert.equal(declsFor(css, '.tvcard')?.get('position'), 'relative');
  const body = declsFor(css, '.tvcard__body');
  assert.equal(body?.get('position'), 'absolute');
  assert.equal(body?.get('bottom'), '0');
  assert.match(body?.get('background') ?? '', /linear-gradient\(to top/);
  assert.ok(hasClass(proof, 'tvcard__vid'));
  assert.ok(hasClass(proof, 'tvcard__body'));
});

test('the overlay never blocks the video: only its link/button take taps', () => {
  assert.equal(declsFor(css, '.tvcard__body')?.get('pointer-events'), 'none');
  const tappable = cssRules(css).filter((r) => r.decls.get('pointer-events') === 'auto')
    .flatMap((r) => r.selectors);
  assert.ok(tappable.some((s) => s.startsWith('.tvcard__body') && /a|button/.test(s)), tappable.join(' | '));
  assert.ok(tappable.some((s) => s.includes('.tstory')), 'the story button stays tappable');
});

test('phones: a smaller 3:4 card about two thirds of the screen wide', () => {
  const PHONE = 'max-width: 760px';
  assert.equal(declsFor(css, '.tvcards', { media: PHONE })?.get('grid-auto-columns'), 'min(64%,250px)');
  assert.equal(declsFor(css, '.tvcard__vid', { media: PHONE })?.get('aspect-ratio'), '3/4');
  for (const r of cssRules(css)) assert.notEqual(r.decls.get('grid-auto-columns'), '84%', 'the old near-full-width card is gone');
});
