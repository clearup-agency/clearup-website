import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
import { codeOnly, readFamily, tagCount } from './source.mjs';

// Nov 11, 2026 — Mohamed's batch (voice note 2:46 PM)
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
const read = (p) => readFileSync(root + p, 'utf8');
const dir = mkdtempSync(path.join(tmpdir(), 'cu-batch11-'));
const bundle = (entry, name) => {
  const out = path.join(dir, name);
  buildSync({ entryPoints: [root + entry], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent' });
  return import(pathToFileURL(out).href);
};
const P = await bundle('src/lib/pages.ts', 'pages.mjs');
const { buildView, snapshotToRaw } = await bundle('src/lib/view.ts', 'view.mjs');
const seed = JSON.parse(read('seed/content.json'));

test('testimonial videos open in the story-like window (Nov 14: not full screen on a laptop), one VideoPlayer', () => {
  const vp = codeOnly(readFamily('src/components/VideoPlayer'));
  assert.match(vp, /tvmodal--video/);
  assert.doesNotMatch(vp, /requestFullscreen/);
  const card = readFamily('src/components/pages/TestimonialCard');
  assert.ok(tagCount(card, 'VideoPlayer') >= 1);
  assert.match(card, /<VideoPlayer\b[^>]*\bmodal\b/);
});

test('the five services reuse the ONE sticky scroll (StageScroll) — no copy of the six-stage component', () => {
  const sys = codeOnly(readFamily('src/components/System'));
  assert.match(sys, /export\s+function\s+StageScroll\b/);
  assert.match(sys, /export\s+function\s+ServicesScroll\b[\s\S]*?<StageScroll\b/);
  assert.match(sys, /export\s+default\s+function\s+System\b[\s\S]*?<StageScroll\b/);
  assert.match(readFamily('src/components/Offerings'), /scroll\s*\)\s*return\s*<ServicesScroll\b/);
});

test('admin: the new switches and the booking link are fields, and the booking link moves every button', () => {
  const sch = JSON.parse(read('src/admin/schema.json'));
  const sec = (n) => sch.sections.find((s) => s.name === n).fields.map((f) => f.name);
  assert.ok(sec('offeringsSection').includes('scroll'));
  assert.ok(sec('problemSection').includes('turnHidden'));
  assert.ok(sch.settings.fields.some((f) => f.name === 'bookingUrl'));
  // behaviour: a valid https bookingUrl becomes nav.ctaHref AND links.book; anything else is ignored
  const site = P.fromLegacy({ settings: seed.settings, sections: seed.sections });
  site.settings = { ...site.settings, bookingUrl: ' https://calendar.google.com/appointments/x ' };
  const v = buildView(snapshotToRaw(site), 'ar', 'home');
  assert.equal(v.base.nav.ctaHref, 'https://calendar.google.com/appointments/x');
  assert.equal(v.ctx.links.book, v.base.nav.ctaHref);
  site.settings = { ...site.settings, bookingUrl: 'http://insecure.example/x' };
  assert.notEqual(buildView(snapshotToRaw(site), 'ar', 'home').ctx.links.book, 'http://insecure.example/x');
  assert.match(codeOnly(readFamily('src/components/Pain')), /\bturnHidden\b/);
});

test('data script hides, never deletes', () => {
  const s = codeOnly(read('scripts/batch-nov11.mjs'));
  assert.doesNotMatch(s, /\bdelete\s+from\b/i);
  assert.match(s, /hidden\s*=\s*\$\d/);
});
