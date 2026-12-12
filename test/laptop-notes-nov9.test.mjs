import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
import { readCss } from './read-css.mjs';
import { codeOnly, cssRules, declsFor, hasClass, readFamily } from './source.mjs';

/* Mohamed's laptop notes + decisions, Nov 9, 2026 */
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
const dir = mkdtempSync(path.join(tmpdir(), 'cu-laptop-'));
const bundle = (entry, name) => {
  const out = path.join(dir, name);
  buildSync({ entryPoints: [root + entry], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent' });
  return import(pathToFileURL(out).href);
};
const P = await bundle('src/lib/pages.ts', 'pages.mjs');
const { buildView, snapshotToRaw } = await bundle('src/lib/view.ts', 'view.mjs');
const seed = JSON.parse(readFileSync(root + 'seed/content.json', 'utf8'));
const siteWith = (settings) => {
  const s = P.fromLegacy({ settings: seed.settings, sections: seed.sections });
  s.settings = { ...s.settings, ...settings };
  return s;
};

test('service cards and the marketing groups show no 01–05 numbers', () => {
  for (const base of ['src/components/Offerings', 'src/components/Services']) {
    assert.doesNotMatch(codeOnly(readFamily(base)), /0\s*\{\s*i\s*\+\s*1\s*\}/, base);
  }
});

test('«احجز مكالمة وضوح» lands on the booking form (#book) when it points at the Contact page', () => {
  for (const lang of ['ar', 'en']) {
    const v = buildView(snapshotToRaw(siteWith({ ctaHref: '/contact/', bookingUrl: '' })), lang, 'services');
    assert.equal(v.ctx.links.book, `/${lang}/contact/#book`);
    assert.equal(v.base.nav.ctaHref, v.ctx.links.book, 'header and bands share the one booking link');
  }
  // the CTA band reads that shared link rather than inventing its own
  assert.match(readFamily('src/components/pages/CtaBand'), /links\??\.book/);
});

test('growth path (Nov 17, proposal 2): a level line with growth bars; the steps light up in order, 1 → n', () => {
  const p = codeOnly(readFamily('src/components/Process'));
  assert.doesNotMatch(p, /proc--pin|padding-top\s*:\s*calc\(/, 'no pinned section, no staircase');
  assert.ok(hasClass(p, 'gp__bar'));
  assert.match(p, /if\s*\(\s*shown\s*>=\s*seen\.current\s*\)\s*return;\s*shown\s*\+=\s*1;/, 'one step at a time, never past the furthest seen');
  const css = readCss(root + 'src/app/globals.css');
  assert.equal(declsFor(css, '.gp__bar b')?.get('height'), 'calc((var(--k) + 1)/var(--n) * 100%)', 'bars rise from the first step to the last');
  assert.equal(declsFor(css, '.gp.is-armed .gp__item:not(.is-lit) .gp__card')?.get('opacity'), '0', 'a step not reached yet does not show (only with JS on)');
  for (const r of cssRules(css)) assert.ok(!r.selectors.some((sel) => sel.includes('.proc--pin')), 'no pinned section in the CSS');
});

// the hero clip's centred laptop player was replaced on Nov 11, 2026 by the big 9:16 intro card (hero-landing-nov11.test.mjs)
