import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chain } from '../scripts/content-release-dec09.mjs';

const live = JSON.parse(readFileSync(new URL('../preview/v3-content.json', import.meta.url), 'utf8'));
const depts = async () => {
  const { DEPARTMENTS } = await import('../src/content/departments.ts');
  const { deptRowData } = await import('../src/lib/dept-override.ts');
  return [DEPARTMENTS, deptRowData];
};
const json = (v) => JSON.parse(JSON.stringify(v));

test('the Dec 9 release chain brings the live content to the approved preview pages, and never drops a section', async () => {
  const d = await depts();
  const { content } = chain(json({ settings: live.settings, sections: live.sections }), d);
  const ids = new Set(content.sections.map((s) => s.id));
  for (const s of live.sections) assert.ok(ids.has(s.id), 'kept ' + s.id);
  const pages = new Set(content.sections.map((s) => s.page));
  for (const p of ['grant', 'svc-ai', 'svc-digital', 'svc-training', 'svc-innovation', 'sector-commercial', 'empower-her']) assert.ok(pages.has(p), 'page ' + p);
  assert.ok(content.settings.navLinks.find((n) => n.href === '/programs/').children.length === 4);
});

test('running the chain again adds and removes no section', async () => {
  const d = await depts();
  const a = json(chain(json({ settings: live.settings, sections: live.sections }), d).content);
  const b = json(chain(a, d).content);
  assert.deepEqual(b.sections.map((s) => s.id), a.sections.map((s) => s.id));
});

test('the layouts step is idempotent and keeps section order of the preview', async () => {
  const { layouts } = await import('../scripts/content-release-dec09.mjs');
  const d = await depts();
  const a = json(chain(json({ settings: live.settings, sections: live.sections }), d).content);
  assert.deepEqual(json(layouts(a)), a);
});
