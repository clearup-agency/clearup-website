import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chain } from '../scripts/content-release-dec09.mjs';
import { transform, HEAD } from '../scripts/content-dec12-consultation.mjs';

const json = (v) => JSON.parse(JSON.stringify(v));
const preview = JSON.parse(readFileSync(new URL('../preview/v3-content.json', import.meta.url), 'utf8'));
const live = async () => {
  const { DEPARTMENTS } = await import('../src/content/departments.ts');
  const { deptRowData } = await import('../src/lib/dept-override.ts');
  return json(chain(json({ settings: preview.settings, sections: preview.sections }), [DEPARTMENTS, deptRowData]).content);
};

test('Dec 12: the Contact page becomes the consultation session page, keeping its form and contact details', async () => {
  const before = await live();
  const { content, changed } = transform(json(before));
  assert.ok(changed);
  for (const s of before.sections) assert.ok(content.sections.some((x) => x.id === s.id), 'kept ' + s.id);
  const page = content.sections.filter((s) => s.page === 'contact').map((s) => s.type);
  assert.deepEqual(page, ['landingHeadSection', 'cardsSection', 'cardsSection', 'fitSection', 'cardsSection', 'formSection', 'faqSection', 'ctaBandSection', 'contactInfoSection']);
  // the other pages are untouched, in the same order
  const others = (c) => c.sections.filter((s) => s.page !== 'contact');
  assert.deepEqual(others(content), others(before));
  // one #book on the page: the form; the closing band has its own anchor
  const form = content.sections.find((s) => s.page === 'contact' && s.type === 'formSection');
  assert.equal(form.data.anchor, 'book');
  assert.equal(content.sections.find((s) => s.id === 'kd12-band').data.anchor, 'ready');
});

test('Dec 12: the form asks the document’s 13 questions over 3 steps, every text in Arabic and English', async () => {
  const { content } = transform(await live());
  const form = content.sections.find((s) => s.page === 'contact' && s.type === 'formSection').data;
  assert.equal(form.steps.length, 3);
  const fields = form.steps.flatMap((s) => s.fields);
  assert.equal(fields.length, 13);
  assert.deepEqual(fields.filter((f) => !f.required).map((f) => f.name), ['phone', 'digital']);
  const scale = fields.find((f) => f.type === 'scale');
  assert.equal(scale.options.length, 7);
  // no empty translation anywhere in the new sections
  const walk = (v, path) => {
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === 'object') {
      if (v._type === 'localeString' || v._type === 'localeText') { assert.ok(v.ar?.trim(), path + ' ar'); assert.ok(v.en?.trim(), path + ' en'); }
      for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
    }
  };
  for (const s of content.sections.filter((x) => x.page === 'contact' && x.type !== 'contactInfoSection')) walk(s.data, s.id);
});

test('Dec 12: runs once — a second run (or later admin edits) is left alone', async () => {
  const a = transform(await live()).content;
  assert.ok(a.sections.some((s) => s.id === HEAD));
  const edited = json(a);
  edited.sections.find((s) => s.id === HEAD).data.title.ar = 'عنوان عدّله الفريق';
  const b = transform(edited);
  assert.equal(b.changed, false);
  assert.deepEqual(b.content, edited);
});
