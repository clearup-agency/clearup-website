// Dec 9, 2026 publish: one step that brings the production content to what the approved preview shows.
// It chains the four content steps, in order, in ONE transaction (the content before is kept in «السجل»):
//   content-nov29 (grant page, English, department pages) → content-dec06 (Services, recruitment, businesses, two grants)
//   → content-dec07 (the Dec 6 review's text fixes) → content-dec07-media (hosted videos)
// Each step is idempotent, so running this again changes nothing. Nothing is deleted.
//   node scripts/content-release-dec09.mjs in.json out.json   → transform a snapshot file ({settings, sections}), offline
//   node scripts/content-release-dec09.mjs [--apply]          → the database (dry run without --apply)
// Netlify runs it at build only while CONTENT_MIGRATE=1 is set (netlify.toml); a failure stops the deploy.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { patch as nov29, } from './content-nov29.mjs';
import { transform as dec06 } from './content-dec06.mjs';
import { transform as dec07 } from './content-dec07.mjs';
import { transform as media } from './content-dec07-media.mjs';

const clone = (v) => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));

async function loadDepartments() {
  const { DEPARTMENTS } = await import('../src/content/departments.ts');
  const { deptRowData } = await import('../src/lib/dept-override.ts');
  if (!DEPARTMENTS?.length || !deptRowData) throw new Error('department texts not found');
  return [DEPARTMENTS, deptRowData];
}

export function chain(snap, depts) {
  const a = nov29(clone(snap), ...depts);
  // content-dec06 numbers some row keys on every run, so a second run is skipped (the Services section is its marker)
  const b = a.content.sections.some((x) => x.id === 'kd6sv-services') ? clone(a.content) : dec06(clone(a.content));
  const c = dec07(clone(b));
  const d = media(clone(c));
  return { content: withLayouts({ settings: d.content.settings, sections: d.content.sections }), steps: { nov29: a.changes.length, media: d.changes.length } };
}

const LAYOUTS = JSON.parse(zlib.gunzipSync(Buffer.from(fs.readFileSync(new URL('./content-dec07-layouts.b64', import.meta.url), 'utf8').trim(), 'base64')).toString('utf8'));
const MARK = 'نشر 9 ديسمبر: تصاميم الأقسام (التخطيطات والألوان) كما في المعاينة';
// The Dec 7 layout choices of the approved preview. One time only (the marker row in «السجل» stops a second run),
// so later admin edits are never overwritten. The preview-only "form sends nothing" notes are NOT copied.
export function layouts(content) {
  const by = new Map(LAYOUTS.sections.map((x) => [x.id, x]));
  const sections = content.sections.map((s) => {
    const l = by.get(s.id);
    if (!l) return s;
    const data = clone(l.data);
    if (s.data && s.data.previewNote !== undefined) data.previewNote = s.data.previewNote; else delete data.previewNote;
    return { ...s, hidden: l.hidden, data };
  });
  const pos = new Map(LAYOUTS.order.map((id, i) => [id, i]));
  sections.sort((a, b) => (pos.has(a.id) ? pos.get(a.id) : 1e6) - (pos.has(b.id) ? pos.get(b.id) : 1e6));
  return { settings: content.settings, sections };
}
const withLayouts = (c) => layouts(c);

const rowOf = (s) => ({ id: s.id, page: s.page, type: s.type, hidden: !!s.hidden, data: s.data });

async function main() {
  const args = process.argv.slice(2).filter((x) => !x.startsWith('--'));
  const apply = process.argv.includes('--apply');
  const depts = await loadDepartments();
  if (args.length >= 2) {
    const snap = JSON.parse(fs.readFileSync(args[0], 'utf8'));
    const { content, steps } = chain({ settings: snap.settings, sections: snap.sections }, depts);
    const second = chain(clone(content), depts);
    fs.writeFileSync(args[1], JSON.stringify(content));
    console.log(`content-release-dec09: sections ${snap.sections.length} -> ${content.sections.length}; steps`, JSON.stringify(steps), '; a re-run on the result changes', same(JSON.parse(JSON.stringify(content)), JSON.parse(JSON.stringify(second.content))) ? 'nothing (idempotent)' : 'SOMETHING (not idempotent)');
    return;
  }
  const url = process.env.DATABASE_URL;
  if (!url) { console.log('content-release-dec09: no DATABASE_URL — skipped'); return; }
  const { default: pg } = await import('pg');
  const { pgSsl } = await import('./db-ssl.mjs');
  const client = new pg.Client({ connectionString: url, ssl: pgSsl(url) });
  try {
    await client.connect();
    await client.query('BEGIN');
    const done = await client.query('SELECT 1 FROM site_v2_versions WHERE detail = $1 LIMIT 1', [MARK]);
    if (done.rows.length) { await client.query('ROLLBACK'); console.log('content-release-dec09: already applied (layouts step done) — nothing to do'); return; }
    const s = await client.query('SELECT data FROM site_v2_settings WHERE id = 1');
    const rows = await client.query('SELECT id, page, type, hidden, data FROM site_v2_sections ORDER BY position');
    const before = { settings: s.rows[0]?.data ?? {}, sections: rows.rows.map(rowOf) };
    if (!before.sections.length) { await client.query('ROLLBACK'); console.log('content-release-dec09: no content in site_v2_sections — skipped'); return; }
    const { content, steps } = chain(before, depts);
    const old = new Map(before.sections.map((x, i) => [x.id, { ...x, position: i }]));
    const added = content.sections.filter((x) => !old.has(x.id));
    const changed = content.sections.filter((x, i) => { const o = old.get(x.id); return o && (o.position !== i || !!o.hidden !== !!x.hidden || !same(o.data, x.data)); });
    const settingsChanged = !same(before.settings, content.settings);
    const lost = before.sections.filter((x) => !content.sections.some((y) => y.id === x.id));
    console.log(`content-release-dec09: sections ${before.sections.length} -> ${content.sections.length}; ${added.length} new, ${changed.length} changed${settingsChanged ? ', settings changed' : ''}; steps ${JSON.stringify(steps)}`);
    if (lost.length) throw new Error('a section would be dropped: ' + lost.map((x) => x.id).join(','));
    if (!apply || (!added.length && !changed.length && !settingsChanged)) {
      await client.query('ROLLBACK');
      console.log(apply ? 'content-release-dec09: already applied — nothing to do' : 'content-release-dec09: dry run — nothing written (add --apply)');
      return;
    }
    await client.query('INSERT INTO site_v2_versions (user_email, action, detail, snapshot) VALUES ($1, $2, $3, $4)',
      ['content-script', 'content', MARK, JSON.stringify(before)]);
    if (settingsChanged) await client.query('UPDATE site_v2_settings SET data = $1, updated_at = now() WHERE id = 1', [JSON.stringify(content.settings)]);
    for (const [i, x] of content.sections.entries()) {
      const o = old.get(x.id);
      if (!o) await client.query('INSERT INTO site_v2_sections (id, page, type, position, hidden, data) VALUES ($1, $2, $3, $4, $5, $6)', [x.id, x.page, x.type, i, !!x.hidden, JSON.stringify(x.data)]);
      else if (o.position !== i || !!o.hidden !== !!x.hidden || !same(o.data, x.data)) await client.query('UPDATE site_v2_sections SET position = $2, hidden = $3, data = $4, updated_at = now() WHERE id = $1', [x.id, i, !!x.hidden, JSON.stringify(x.data)]);
    }
    const draft = await client.query('SELECT data FROM site_v2_drafts WHERE id = 1');
    if (draft.rows[0] && Array.isArray(draft.rows[0].data?.sections) && draft.rows[0].data.sections.length) {
      const d = chain({ settings: draft.rows[0].data.settings ?? {}, sections: draft.rows[0].data.sections }, depts).content;
      await client.query('UPDATE site_v2_drafts SET data = $1 WHERE id = 1', [JSON.stringify({ ...draft.rows[0].data, ...d })]);
      console.log('content-release-dec09: the unpublished admin draft was brought along');
    }
    await client.query('COMMIT');
    console.log('content-release-dec09: applied (the previous content is in «السجل»).');
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('content-release-dec09: NOT APPLIED:', e.message);
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => {});
  }
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
