import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, readdirSync } from 'node:fs';
import { readTree, codeOnly } from './source.mjs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
// The live editor renders the draft in the browser with the same code as the public pages (src/lib/view.ts).
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/'); // not URL.pathname: that is /D:/... on Windows
const out = path.join(mkdtempSync(path.join(tmpdir(), 'cu-view-')), 'view.mjs');
buildSync({ entryPoints: [root + 'src/lib/view.ts'], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent' });
const { buildView, snapshotToRaw, seedContent } = await import(pathToFileURL(out).href);
const seed = JSON.parse(readFileSync(root + 'seed/content.json', 'utf8'));

test('a draft renders every visible section, in the draft order, in both languages', () => {
  const draft = { settings: seed.settings, sections: [...seed.sections].reverse() };
  for (const lang of ['ar', 'en']) {
    const v = buildView(snapshotToRaw(draft), lang);
    assert.deepEqual(v.sections.map((s) => s.key), draft.sections.map((s) => s.id));
    assert.equal(v.lang, lang);
  }
});
test('hidden sections stay off the page, except the one being edited (shown, flagged hidden)', () => {
  const sections = seed.sections.map((s, i) => (i === 1 ? { ...s, hidden: true } : s));
  const raw = snapshotToRaw({ settings: seed.settings, sections });
  assert.equal(buildView(raw, 'ar').sections.length, seed.sections.length - 1);
  const v = buildView(raw, 'ar', 'home', { showHidden: sections[1].id });
  assert.equal(v.sections.length, seed.sections.length);
  assert.equal(v.sections[1].hidden, true);
  assert.equal(v.sections[0].hidden, undefined);
});
test('typing a new text or colour in the draft changes what the preview renders', () => {
  const s = structuredClone(seedContent);
  s.settings.brandName = 'TEST BRAND';
  s.settings.colors = { ...(s.settings.colors || {}), purple: { _type: 'color', hex: '#C2185B' } };
  const v = buildView(snapshotToRaw(s), 'ar');
  assert.equal(v.base.site.brandName, 'TEST BRAND');
  assert.equal(v.colors.purple, '#C2185B');
});
test('the preview may only be framed by our own admin; the admin itself never', async () => {
  // asserted on the config Next actually receives, not on its source text
  const cfg = (await import('../next.config.mjs')).default;
  assert.equal(typeof cfg.headers, 'function', 'security headers are configured');
  const rules = await cfg.headers();
  const bySource = Object.fromEntries(rules.map((r) => [r.source, Object.fromEntries(r.headers.map((h) => [h.key, h.value]))]));
  for (const src of ['/admin/:path*', '/api/admin/:path*']) {
    assert.equal(bySource[src]['Content-Security-Policy'], "frame-ancestors 'none'", src);
    assert.equal(bySource[src]['X-Frame-Options'], 'DENY', src);
    assert.equal(bySource[src]['Cache-Control'], 'no-store', src);
    assert.equal(bySource[src]['X-Content-Type-Options'], 'nosniff', src);
  }
  assert.equal(bySource['/preview/:path*']['Content-Security-Policy'], "frame-ancestors 'self'");
  assert.equal(bySource['/preview/:path*']['X-Frame-Options'], 'SAMEORIGIN');
  const page = readTree('src/app/preview');
  assert.match(page, /editorState\s*\(\s*\)/, 'preview page must check the admin session');
  const frame = readTree('src/admin/ui');
  assert.match(frame, /\.origin\s*!==\s*window\.location\.origin/, 'preview must ignore messages from other origins');
});

test('dangerouslySetInnerHTML only ever injects generated CSS / escaped JSON-LD / a constant', () => {
  // The allowlist: theme+font CSS built from validated values (design.ts/fonts.ts/theme.ts),
  // Thmanyah @font-face, per-section design CSS, and ldJson() which escapes '<'.
  // A new use anywhere else fails here until a human checks what flows into it.
  const allowed = new Set(['src/app/[lang]/layout.shared.tsx', 'src/app/[lang]/programs/[dept]/page.tsx', 'src/components/Sections.tsx',
    'src/components/SitePage.tsx', 'src/components/ThmanyahHead.tsx']);
  const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const users = walk(path.join(root, 'src')).filter((f) => /\.tsx$/.test(f) && codeOnly(readFileSync(f, 'utf8')).includes('dangerouslySetInnerHTML'))
    .map((f) => path.relative(root, f).split(sep).join('/')).sort();
  assert.deepEqual(users, [...allowed].sort());
  // and never a raw content field: __html is a local css/json variable or a string constant
  for (const f of users) {
    for (const m of codeOnly(readFileSync(path.join(root, f), 'utf8')).matchAll(/__html:\s*([^}]+)}/g)) {
      assert.doesNotMatch(m[1], /\.(data|title|body|text|ar|en)\b|settings\.|seed/, `${f}: ${m[1]}`);
    }
  }
});
