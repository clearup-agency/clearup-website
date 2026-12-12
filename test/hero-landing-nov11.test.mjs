import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, mkdirSync } from 'node:fs';
import { readCss } from './read-css.mjs';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
import { codeOnly, cssRules, declsFor, hasClass, readFamily, tagCount } from './source.mjs';

// Nov 11, 2026 (the client's note via Mohamed): the hero becomes a landing hero — the animated logo is gone, the
// intro video is a 9:16 card beside the text, behind both the 9 Business Model Canvas blocks as photos under a dark
// purple layer; the numbers right after it are large cards that count up once in view.
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const css = readCss(new URL('../src/app/globals.css', import.meta.url));
const hero = codeOnly(readFamily('src/components/Hero'));
const clip = codeOnly(readFamily('src/components/ClipCard'));
const strip = codeOnly(readFamily('src/components/StatsStrip'));
const count = codeOnly(readFamily('src/components/StatCount'));
const schema = JSON.parse(read('../src/admin/schema.json'));
const section = (n) => schema.sections.find((s) => s.name === n);

test('hero: no animated logo; the intro video is the one video component; 9 canvas blocks with placeholders', () => {
  assert.ok(!existsSync(new URL('../src/components/HeroMotion.tsx', import.meta.url)), 'HeroMotion is deleted');
  assert.doesNotMatch(hero, /mk__|HeroMotion|<video[\s>]|<iframe[\s>]/);
  assert.match(hero, /<ClipCard\b[^>]*d=\{d\}/);
  assert.match(clip, /<VideoPlayer\b[^>]*variant\s*=\s*["']clip["']/);
  const areas = [...hero.matchAll(/area:\s*['"](\w\w)['"]\s*,\s*key:\s*['"](\w+)['"]/g)].map((m) => m[2]);
  assert.equal(areas.length, 9);
  for (const k of areas) for (const w of [400, 800]) assert.ok(existsSync(new URL(`../public/hero-canvas/${k}-${w}.webp`, import.meta.url)), k + w);
  const bg = cssRules(css).find((r) => r.decls.has('grid-template-areas') && r.decls.get('grid-template-areas').includes('"kp'));
  assert.equal(bg?.decls.get('grid-template-areas'),
    '"kp kp ka ka vp vp cr cr cs cs" "kp kp kr kr vp vp ch ch cs cs" "co co co co co re re re re re"');
  assert.doesNotMatch(css, /\.mk__|\.hx__|hero__foot|clip__scrim/, 'the old hero CSS is gone');
});

test('hero admin: canvas photos and the poster frame are optional fields (placeholders stay the default)', () => {
  const h = section('heroSection');
  const canvas = h.fields.find((f) => f.name === 'canvas');
  assert.equal(canvas.type, 'array');
  assert.deepEqual(canvas.of[0].fields.map((f) => f.name), ['image']); // option A: no labels on the blocks
  const posterAt = h.fields.find((f) => f.name === 'clip').fields.find((f) => f.name === 'posterAt');
  assert.equal(posterAt.type, 'number');
  assert.match(clip, /POSTER_AT\s*=\s*12\.6\b/);
});

test('numbers: 4 big cards (2 × 2 on a phone), the 4th a pending placeholder the admin can replace or switch off', () => {
  assert.match(strip, /items\.length\s*===\s*3\s*&&\s*s\.placeholder4\s*!==\s*false/);
  assert.match(strip, /['"]نتائج تُقاس، لا وعود تُقال['"]/);
  const grid = declsFor(css, '.xstats__grid', { topLevel: true });
  assert.equal(grid?.get('display'), 'grid');
  assert.equal(grid?.get('grid-template-columns'), 'repeat(4,minmax(0,1fr))');
  assert.equal(declsFor(css, '.xstats__grid', { media: 'max-width: 1080px' })?.get('grid-template-columns'), 'repeat(2,minmax(0,1fr))');
  assert.equal(declsFor(css, '.xstats__grid--3', { media: 'max-width: 1080px' })?.get('grid-template-columns'), 'repeat(2,minmax(0,1fr))');
  const st = section('statsSection');
  assert.ok(st.fields.find((f) => f.name === 'placeholder4'));
  assert.ok(!st.fields.find((f) => f.name === 'items').of[0].fields.find((f) => f.name === 'icon'), 'option A: no icons');
});

test('count-up: once in view, never for reduced motion, the finished figure holds the width', () => {
  assert.match(count, /prefers-reduced-motion:\s*reduce/);
  assert.match(count, /new\s+IntersectionObserver\s*\(/);
  assert.ok(hasClass(count, 'cnt__w'));
  assert.match(count, /aria-hidden\s*=\s*["']true["']/);
  assert.match(count, /sr-only["'][^>]*>\s*\{value\}/);
  assert.equal(declsFor(css, '.cnt__w')?.get('visibility'), 'hidden');
});

test('count-up: figures split into signs and digits and come back formatted the same', async () => {
  const mod = await import('../src/lib/figures.ts');
  assert.deepEqual(mod.splitFigure('+1,200'), { pre: '+', num: 1200, dec: 0, comma: true, post: '' });
  assert.deepEqual(mod.splitFigure('164%'), { pre: '', num: 164, dec: 0, comma: false, post: '%' });
  assert.deepEqual(mod.splitFigure('$4.7M+'), { pre: '$', num: 4.7, dec: 1, comma: false, post: 'M+' });
  assert.equal(mod.formatFigure(1200, 0, true), '1,200');
  assert.equal(mod.formatFigure(37, 0, true), '37');
  assert.equal(mod.splitFigure('قريباً'), null);
});

test('the intro video card plays in place in the hero (it replaced the Nov 9 corner clip and its centred laptop player)', () => {
  const clipCss = declsFor(css, '.clip', { topLevel: true });
  assert.equal(clipCss?.get('position'), 'relative');
  assert.equal(clipCss?.get('width'), 'clamp(280px,23vw,330px)');
  const media = declsFor(css, '.clip__media', { topLevel: true });
  assert.equal(media?.get('aspect-ratio'), '9/16');
  assert.equal(media?.get('width'), '100%');
  assert.notEqual(declsFor(css, '.clip.is-on .clip__media')?.get('position'), 'fixed');
});

// Nov 11, 2026: Mohamed picked option A («dark & calm») of three hero designs
test('option A: hero and numbers are always dark, whatever colour the admin gives the section', () => {
  assert.equal(declsFor(css, '.hl.hl')?.get('background'), '#0d0a18!important');
  assert.equal(declsFor(css, '.xstats.xstats')?.get('background'), '#0d0a18!important');
  assert.match(declsFor(css, '.hl__shade')?.get('background') ?? '', /rgba\(13,10,24,\.79\)/, 'near-black layer ~79 %');
  assert.equal(declsFor(css, '.hl__b img')?.get('filter'), 'grayscale(1) blur(1.5px)', 'photos grayscale + softly blurred (recognisable)');
  assert.ok(cssRules(css).some((r) => r.selectors.includes('.hl__lines') && /^radial-gradient/.test(r.decls.get('mask-image') ?? '')),
    'outlines only around the edges');
  assert.ok(hasClass(hero, 'hl__glow'));
  assert.ok(hasClass(hero, 'hl__wa'), 'WhatsApp is a plain text link');
  assert.doesNotMatch(hero, /figcaption|btn--line|btn--light/);
  assert.doesNotMatch(strip, /xstat__ic|ICONS|<svg[\s>]/, 'no icon cards');
  assert.match(declsFor(css, '.xstat + .xstat')?.get('border-inline-start') ?? '', /^1px solid/, 'thin dividers');
  assert.match(clip, /<figcaption>\s*<b>\{c\.name\}<\/b>/, 'one caption under the card');
});

test('option A: the numbers follow the hero straight on when only the logo strip sits between them', async () => {
  // the real exported function, bundled like the other component tests (no eval of its source)
  const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
  mkdirSync(root + 'node_modules/.cache', { recursive: true });
  const out = path.join(mkdtempSync(root + 'node_modules/.cache/cu-hero-'), 'sections.mjs');
  buildSync({ stdin: { contents: "export { numbersAfterHero } from './src/components/Sections.tsx';", resolveDir: root, loader: 'tsx' },
    bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent',
    jsx: 'automatic', loader: { '.tsx': 'tsx' }, external: ['react', 'react-dom', 'react/jsx-runtime', 'next', 'next/*'] });
  const { numbersAfterHero } = await import(pathToFileURL(out).href);
  const s = (...t) => t.map((type) => ({ type }));
  const order = (x) => numbersAfterHero(x).map((y) => y.type).join(' ');
  assert.equal(order(s('heroSection', 'clientsSection', 'statsSection', 'problemSection')), 'heroSection statsSection clientsSection problemSection');
  assert.equal(order(s('heroSection', 'statsSection', 'clientsSection')), 'heroSection statsSection clientsSection');
  assert.equal(order(s('heroSection', 'problemSection', 'statsSection')), 'heroSection problemSection statsSection');
  assert.equal(order(s('clientsSection', 'statsSection')), 'clientsSection statsSection');
  assert.deepEqual(numbersAfterHero([]), []);
});

// Nov 11, 2026 (Mohamed): the top bar is white everywhere, over the dark hero too — no dark-bar script
test('the top bar stays white over the hero', () => {
  assert.ok(!existsSync(new URL('../src/components/NavTone.tsx', import.meta.url)));
  assert.ok(!/NavTone/.test(hero));
  assert.ok(!/data-nav/.test(css));
  assert.equal(declsFor(css, '.nav', { topLevel: true })?.get('background'), '#fff');
});
