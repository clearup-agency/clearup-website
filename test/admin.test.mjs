import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lockoutAfterFailure, LOCK_MS, WINDOW_MS } from '../src/admin/lockout.ts';
import { readSession, signSession } from '../src/admin/session.ts';
import { blocksToText, textToBlocks } from '../src/admin/blocks.ts';

test('lockout: 5 wrong passwords within 15 minutes lock sign-in for 15 minutes', () => {
  let st = null;
  const t0 = 1_000_000;
  for (let i = 1; i <= 4; i++) { st = lockoutAfterFailure(st, t0 + i * 1000); assert.equal(st.lockedUntil, null, 'try ' + i); }
  st = lockoutAfterFailure(st, t0 + 5000);
  assert.equal(st.fails, 5);
  assert.equal(st.lockedUntil, t0 + 5000 + LOCK_MS);
});
test('lockout: old failures expire after the window, and after a lock the count restarts', () => {
  const a = lockoutAfterFailure({ fails: 4, firstFailAt: 0, lockedUntil: null }, WINDOW_MS + 1);
  assert.deepEqual(a, { fails: 1, firstFailAt: WINDOW_MS + 1, lockedUntil: null });
  const b = lockoutAfterFailure({ fails: 5, firstFailAt: 0, lockedUntil: 100 }, 200);
  assert.equal(b.fails, 1);
});
test('session cookie: valid round trip, rejects tampering, wrong secret and expiry', () => {
  const secret = 'x'.repeat(40);
  const c = signSession(7, 2, secret, 60_000, 1000);
  assert.deepEqual(readSession(c, secret, 2000), { uid: 7, sv: 2 });
  assert.equal(readSession(c, 'y'.repeat(40), 2000), null);
  assert.equal(readSession(c, secret, 70_000), null);
  const [body, sig] = c.split('.');
  const forged = Buffer.from(JSON.stringify({ uid: 1, sv: 2, exp: 9e15 })).toString('base64url') + '.' + sig;
  assert.equal(readSession(forged, secret, 2000), null);
  assert.equal(readSession(body, secret, 2000), null);
  assert.equal(readSession(undefined, secret), null);
});
test('rich text: paragraphs, headings, bullets survive a round trip', () => {
  const text = 'فقرة أولى\nسطر ثانٍ\n\n## عنوان\n\n- نقطة 1\n- نقطة 2\n\n1. أول\n2. ثاني';
  const blocks = textToBlocks(text);
  assert.deepEqual(blocks.map((b) => b.style + (b.listItem ? ':' + b.listItem : '')), ['normal', 'h3', 'normal:bullet', 'normal:bullet', 'normal:number', 'normal:number']);
  assert.equal(blocksToText(blocks), text);
});

// validate.ts: every admin save passes through cleanSection/cleanSettings. Bundled like the
// other lib tests (it imports the schema JSON and extensionless modules).
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
const vOut = path.join(mkdtempSync(path.join(tmpdir(), 'cu-validate-')), 'validate.mjs');
buildSync({ entryPoints: [root + 'src/admin/validate.ts'], bundle: true, format: 'esm', platform: 'node', outfile: vOut, alias: { '@': root + 'src' }, loader: { '.json': 'json' }, logLevel: 'silent' });
const V = await import(pathToFileURL(vOut).href);
const ls = (ar, en = '') => ({ _type: 'localeString', ar, en });

test('validate: only schema fields survive a save; unknown section types are refused', () => {
  const out = V.cleanSection('heroSection', { kicker: ls('مرحبا', 'Hi'), evil: '<script>', hidden: true, anchor: 'top' });
  assert.deepEqual(Object.keys(out).sort(), ['anchor', 'kicker']);
  assert.equal(out.kicker.ar, 'مرحبا');
  assert.throws(() => V.cleanSection('nopeSection', {}), V.ValidationError);
  assert.deepEqual(V.cleanSection('heroSection', null), {});
  assert.deepEqual(V.cleanSettings({ brandName: 'ClearUp', hacked: 1 }), { brandName: 'ClearUp' });
});

test('validate: unsafe links/media/colours are refused, safe ones kept (no javascript: anywhere)', () => {
  assert.throws(() => V.cleanSettings({ instagram: 'javascript:alert(1)' }), V.ValidationError);
  assert.throws(() => V.cleanSettings({ ctaHref: '//evil.example/x' }), V.ValidationError);
  assert.equal(V.cleanSettings({ ctaHref: '#book' }).ctaHref, '#book');
  assert.equal(V.cleanSettings({ instagram: 'https://instagram.com/clearup.agency' }).instagram, 'https://instagram.com/clearup.agency');
  assert.throws(() => V.cleanSettings({ logo: { _type: 'image', url: 'data:image/svg+xml,<svg onload=alert(1)>' } }), V.ValidationError);
  assert.equal(V.cleanSettings({ logo: { _type: 'image', url: '/brand/clearup-logo.svg', width: 10.6 } }).logo.width, 11);
  assert.throws(() => V.cleanSettings({ colors: { purple: { _type: 'color', hex: 'purple;}</style>' } } }), V.ValidationError);
});

test('validate: whatsapp/contactTo/anchor shapes are enforced and normalised', () => {
  assert.equal(V.cleanSettings({ whatsapp: '970599000000' }).whatsapp, '970599000000');
  assert.throws(() => V.cleanSettings({ whatsapp: '+970 59 900 0000' }), V.ValidationError);
  assert.equal(V.cleanSettings({ contactTo: ' Admin@ClearUp.ps ' }).contactTo, 'admin@clearup.ps');
  assert.throws(() => V.cleanSettings({ contactTo: 'not-an-email' }), V.ValidationError);
  assert.throws(() => V.cleanSection('heroSection', { anchor: 'Bad Anchor!' }), V.ValidationError);
  assert.equal(V.isId('abc-123'), true);
  assert.equal(V.isId('../etc'), false);
  assert.equal(V.isId(''), false);
});

test('validate: texts are capped and rich-text link marks keep only safe hrefs', () => {
  const out = V.cleanSection('heroSection', { kicker: ls('x'.repeat(30_000)) });
  assert.equal(out.kicker.ar.length, 20_000);
  const block = (href) => ({ _type: 'localeBlock', ar: [{ _type: 'block', style: 'h1', markDefs: [{ _key: 'm1', href }], children: [{ text: 'نص', marks: ['m1', 42] }] }], en: [] });
  const types = V.cleanSettings({ footerLine: ls('x') }); // settings smoke: localeString round-trips
  assert.equal(types.footerLine.ar, 'x');
  const sec = V.cleanSection('textImageSection', { body: block('javascript:alert(1)') });
  const b = sec.body?.ar?.[0];
  assert.ok(b, 'body block kept'); assert.deepEqual(b.markDefs, []); assert.equal(b.style, 'normal'); assert.deepEqual(b.children[0].marks, ['m1']);
});
