import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
import { notFoundTexts, NF_DEFAULT } from '../src/lib/notfound.ts';
import { DEPT_COPY_EDITABLE } from '../src/content/departments.ts';

const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
mkdirSync(root + 'node_modules/.cache', { recursive: true });
const dir = mkdtempSync(root + 'node_modules/.cache/cu-nf-');
const out = path.join(dir, 'validate.mjs');
buildSync({ entryPoints: [root + 'src/admin/validate.ts'], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent', jsx: 'automatic', external: ['server-only'] });
const { cleanSettings } = await import(pathToFileURL(out).href);

test('404 texts: bundled when nothing is set, an edit shows, a blank field falls back', () => {
  assert.deepEqual(notFoundTexts(null), NF_DEFAULT);
  assert.deepEqual(notFoundTexts({}), NF_DEFAULT);
  const t = notFoundTexts({ notFound: { title: { ar: 'لم نجد الصفحة', en: '' }, book: { ar: '  ', en: 'Talk to us' } } });
  assert.equal(t.title.ar, 'لم نجد الصفحة');
  assert.equal(t.title.en, NF_DEFAULT.title.en);
  assert.equal(t.book.ar, NF_DEFAULT.book.ar);
  assert.equal(t.book.en, 'Talk to us');
});

test('the admin keeps notFound in the site settings', () => {
  const s = cleanSettings({ notFound: { _type: 'object', title: { _type: 'localeString', ar: 'س', en: 'x' } } });
  assert.equal(s.notFound.title.ar, 'س');
  assert.equal(notFoundTexts(s).title.en, 'x');
});

test('breadcrumb and tab-bar wording of the department pages are editable', () => {
  for (const k of ['home', 'solutions', 'tabsLabel']) assert.ok(DEPT_COPY_EDITABLE.includes(k), k);
});
