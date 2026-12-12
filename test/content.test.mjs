import { test } from 'node:test';
import assert from 'node:assert/strict';
import ar from '../src/content/ar.ts';
import en from '../src/content/en.ts';
// AR and EN dictionaries must keep the same shape (cheap guard against a missing translation).
// Compared on the imported objects, recursively — key order and formatting in the files don't matter,
// and a nested key added to one language only is caught too (the old source-regex only saw top levels).
const shape = (v) => {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]));
  return typeof v;
};
test('ar and en have the same shape, all the way down', () => {
  assert.deepEqual(shape(en), shape(ar));
  assert.equal(ar.dir, 'rtl');
  assert.equal(en.dir, 'ltr');
});
