import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { readCss } from './read-css.mjs';
import { cssRules, codeOnly } from './source.mjs';
import { toneOf, designCss, TONES } from '../src/lib/design.ts';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

// Mohamed, Nov 11, 3:41 PM: no automatic colour rhythm — each section shows its own «لون القسم»
test('each section keeps its own colour: the band comes from its «لون القسم», no page-wide rule', () => {
  const sx = codeOnly(read('../src/components/Sections.tsx'));
  assert.match(sx, /toneOf\(\s*data\.design\s*\)/);
  assert.doesNotMatch(sx, /rhythm|pageTones/);
  assert.equal(existsSync(new URL('../src/lib/rhythm.ts', import.meta.url)), false);
});

test('publish script sets the colours Mohamed listed, idempotently', () => {
  const s = read('../scripts/batch-nov11.mjs');
  for (const [page, type] of [['home', 'problemSection'], ['home', 'toolsSection'], ['services', 'auditSection'], ['services', 'toolsSection']]) {
    assert.match(s, new RegExp(`\\[\\s*['"]${page}['"]\\s*,\\s*['"]${type}['"]\\s*,\\s*\\{[^}]*tone:\\s*['"]light['"]`), `${page}/${type}`);
  }
  assert.match(s, /bg:\s*['"]#F1EAF8['"]/i);
  assert.match(s, /\.every\(/); // already-set rows are skipped (idempotent)
  assert.match(s, /continue;/);
});

test('growth path (Nov 17, level timeline): the line fills in purple as the steps light up', () => {
  const css = readCss(new URL('../src/app/globals.css', import.meta.url));
  const rule = cssRules(css).find((r) => r.selectors.includes('.gp__rail i'));
  assert.match(rule?.decls.get('background') ?? '', /^var\(--purple\)/, 'the growth-path line fills in purple');
});

test('design.ts: toneOf accepts only the known tones; designCss emits only validated values', () => {
  assert.deepEqual([...TONES], ['dark', 'purple', 'light', 'lav']);
  for (const t of TONES) assert.equal(toneOf({ tone: t }), t);
  for (const bad of [{ tone: 'red' }, { tone: 1 }, {}, null, 'dark', undefined]) assert.equal(toneOf(bad), '');
  assert.equal(designCss('k1', {}), '');
  assert.equal(designCss('bad key!', { bg: '#fff' }), '', 'an unsafe section key emits nothing');
  assert.equal(designCss('k1', null), '');
  const css = designCss('k1', { bg: '#F1EAF8', text: '#111', pad: 's', align: 'center' });
  assert.match(css, /background:#F1EAF8!important/);
  assert.match(css, /color:#111!important/);
  assert.match(css, /text-align:center/);
  // injection attempts through admin values never reach the stylesheet
  const evil = designCss('k1', { bg: 'red}body{display:none', text: 'x;}</style><script>', bgImage: { src: 'javascript:alert(1)' }, pad: 'huge', align: 'right' });
  assert.equal(evil, '');
  const img = designCss('k1', { bgImage: { src: '/media/a.webp' } });
  assert.match(img, /url\("\/media\/a\.webp"\)/);
  assert.equal(designCss('k1', { bgImage: { src: 'https://x.example/a b.png' } }), '', 'a URL with a space is refused');
});
