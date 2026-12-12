import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readCss } from './read-css.mjs';
import { cssRules, declsFor, hasClass, readFamily } from './source.mjs';

// One «احجز مكالمة» on phones (Mohamed, Nov 8, 2026): the fixed bar at the bottom carries it, so the header's button
// is hidden at phone width; desktop/tablet keep the header button (no bar there). The menu sheet keeps its own.
// CSS is asserted as parsed declarations (any formatting/order), components as a module family.
const css = readCss(new URL('../src/app/globals.css', import.meta.url));
const PHONE = 'max-width: 760px';

test('phones: the header «احجز مكالمة» is hidden and never shown again by a later phone rule', () => {
  const rules = cssRules(css).filter((r) => r.selectors.includes('.nav .btn--sm') && (r.media ?? '').includes(PHONE));
  assert.ok(rules.length > 0, 'a phone rule for the header button exists');
  assert.equal(rules[rules.length - 1].decls.get('display'), 'none', 'the last phone rule hides it');
  for (const r of rules) assert.doesNotMatch(r.decls.get('display') ?? '', /^(inline-)?flex$/);
});

test('phones: the bottom bar still carries the booking button', () => {
  assert.equal(declsFor(css, '.mbar', { media: PHONE })?.get('display'), 'flex', 'the bar is shown on phones');
  assert.ok(hasClass(readFamily('src/components/MobileBar'), 'mbar__book'));
});

test('desktop header still renders the button; the menu sheet keeps its own', () => {
  const nav = readFamily('src/components/Nav');
  assert.ok(hasClass(nav, 'btn--sm'));
  assert.ok(hasClass(nav, 'nav__sheet-cta'));
});
