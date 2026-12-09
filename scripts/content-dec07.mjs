#!/usr/bin/env node
/* Dec 7, 2026 content fixes from the Dec 6 site review (Mohamed's decisions, voice note 21:20). Bracketed template
   texts, the «up to 75%» figures and every phone number are NOT touched. What it does:
   - Sawt (English): the cut-off «developmen» is completed
   - the free first session has one name (AR «جلسة تشخيص مجانية», EN «free diagnosis session»), and is no longer
     called a «منحة»/grant on the home note and the contact lead
   - the deadline is written «21 يناير 2027» / «21 January 2027»
   - brand: «ClearUp» in English text becomes «Clear Up», «كلير اب» becomes «كلير أب»
   - LinkedIn: clearupagenecy → clearupagency
   - the accelerator menu no longer lists «عن المسرّعة» twice (the menu word already opens that page)
   - the five departments' «التفاصيل» go to their own page (not the programs page)
   - the sector choice in the two forms gets «منشآت تجارية / Businesses»
   Same shape as content-nov29.mjs: one transaction, the content before kept in «السجل», idempotent.
     node scripts/content-dec07.mjs snapshot.json out.json   → transform a snapshot file
     node scripts/content-dec07.mjs [--apply]                → the database (dry run without --apply) */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const DEPT_PAGES = { 'العمليات': 'operations', 'المالية': 'finance', 'المراقبة والتقييم': 'monitoring-evaluation', 'جذب التبرعات': 'donations', 'كفاءة التمويل': 'funding-efficiency', 'التوظيف': 'recruitment' };

// [from, to] text rules, applied in order to the Arabic / English text of the content (never to links, keys or the chatbot's keyword lists)
const AR = [
  ['ما هي «مكالمة الوضوح»؟', 'ما هي «جلسة التشخيص»؟'],
  ['مكالمة وضوح وتشخيص مجاني', 'جلسة تشخيص مجانية'],
  ['جلسة التشخيص منحة مجانية مخصصة للمؤسسات', 'جلسة التشخيص مجانية ومخصصة للمؤسسات'],
  ['منحة مخصصة للمؤسسات التي تستوفي معايير الأهلية.', 'جلسة مجانية ومخصصة للمؤسسات التي تستوفي معايير الأهلية.'],
  ['احجز مكالمة وضوح', 'احجز جلسة تشخيص مجانية'],
  ['مكالمة وضوح مجانية', 'جلسة تشخيص مجانية'],
  ['مكالمة الوضوح', 'جلسة التشخيص المجانية'],
  ['مكالمة وضوح', 'جلسة تشخيص مجانية'],
  ['حجز مكالمة مجانية', 'حجز جلسة تشخيص مجانية'],
  ['مكالمة مجانية', 'جلسة تشخيص مجانية'],
  ['21/1/2027', '21 يناير 2027'],
  ['كلير اب', 'كلير أب'],
];
const EN = [
  ['What is the clarity call?', 'What is the diagnosis session?'],
  ['free clarity call and diagnosis', 'free diagnosis session'],
  ['The diagnosis session is a free grant for organizations that meet the eligibility criteria', 'The diagnosis session is free and open to organizations that meet the eligibility criteria'],
  ['Book a clarity call', 'Book a free diagnosis session'],
  ['a free clarity call', 'a free diagnosis session'],
  ['free clarity call', 'free diagnosis session'],
  ['a clarity call', 'a free diagnosis session'],
  ['the clarity call', 'the free diagnosis session'],
  ['clarity call', 'diagnosis session'],
  ['free diagnostic session', 'free diagnosis session'],
  ['book a free call', 'book a free diagnosis session'],
  ['21/1/2027', '21 January 2027'],
];
const isText = (v, path) => typeof v === 'string' && !/\.(href|url|src|_key|_type|name|slug)$/.test(path) && !path.includes('.keys.') && !/^(https?:|\/|#|mailto:)/.test(v);
const brand = (s) => (/https?:|@|clearup/i.test(s) ? s : s.replace(/ClearUp/g, 'Clear Up'));

function text(v, path) {
  let s = v;
  if (/\.ar$|\.ar\[/.test(path) || path.endsWith('.ar')) for (const [a, b] of AR) s = s.split(a).join(b);
  else if (/\.en$/.test(path)) {
    for (const [a, b] of EN) s = s.split(a).join(b);
    s = s.replace(/developmen$/, 'development.').replace(/developmen\s*$/, 'development.');
  }
  return brand(s);
}
function walk(v, path, hit) {
  if (typeof v === 'string') return isText(v, path) ? text(v, path) : v;
  if (Array.isArray(v)) return v.map((x, i) => walk(x, `${path}[${i}]`, hit));
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, x] of Object.entries(v)) o[k] = walk(x, `${path}.${k}`, hit);
    // an item that links a department by name goes to that department's page
    const tn = typeof o.t === 'string' ? o.t : o.t?.ar;
    if (tn && DEPT_PAGES[tn] && o.href === '/programs/#dept') o.href = `/programs/${DEPT_PAGES[tn]}/`;
    if (o.name === 'sector' && o.type === 'radio' && Array.isArray(o.options) && !o.options.some((x) => x?.en === 'Businesses')) {
      o.options = [...o.options, { ar: 'منشآت تجارية', en: 'Businesses', _key: 'ksec-com', _type: 'localeString' }];
    }
    return o;
  }
  return v;
}
export function transform(snap) {
  const out = { settings: walk(snap.settings ?? {}, 'settings'), sections: (snap.sections ?? []).map((s) => ({ ...s, data: walk(s.data, `${s.page}/${s.id}`) })) };
  for (const x of out.settings.socials ?? []) if (typeof x.url === 'string') x.url = x.url.replace('clearupagenecy', 'clearupagency');
  // the accelerator menu: «عن المسرّعة» (same address as its parent) goes
  for (const n of out.settings.navLinks ?? []) if (n.href === '/accelerator/' && Array.isArray(n.children)) n.children = n.children.filter((c) => c.href !== '/accelerator/');
  return out;
}

const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));

async function main() {
  const [, , a1, a2] = process.argv;
  if (a1 && !a1.startsWith('--')) { fs.writeFileSync(a2, JSON.stringify(transform(JSON.parse(fs.readFileSync(a1, 'utf8'))))); return; }
  const apply = process.argv.includes('--apply');
  const url = process.env.DATABASE_URL;
  if (!url) { console.log('content-dec07: no DATABASE_URL — skipped'); return; }
  const { default: pg } = await import('pg');
  const { pgSsl } = await import('./db-ssl.mjs');
  const client = new pg.Client({ connectionString: url, ssl: pgSsl(url) });
  try {
    await client.connect();
    await client.query('BEGIN');
    const s = await client.query('SELECT data FROM site_v2_settings WHERE id = 1');
    const rows = await client.query('SELECT id, page, type, hidden, data FROM site_v2_sections ORDER BY position');
    const before = { settings: s.rows[0]?.data ?? {}, sections: rows.rows.map((r) => ({ id: r.id, page: r.page, type: r.type, hidden: r.hidden, data: r.data })) };
    if (!before.sections.length) { await client.query('ROLLBACK'); console.log('content-dec07: no content — skipped'); return; }
    const after = transform(before);
    const changedSections = after.sections.filter((x, i) => !same(x.data, before.sections[i].data));
    const settingsChanged = !same(before.settings, after.settings);
    console.log(`content-dec07: ${changedSections.length} section(s)${settingsChanged ? ' + the settings' : ''} to change`);
    if (!apply || (!changedSections.length && !settingsChanged)) {
      await client.query('ROLLBACK');
      console.log(apply ? 'content-dec07: already applied — nothing to do' : 'content-dec07: dry run (add --apply)');
      return;
    }
    await client.query('INSERT INTO site_v2_versions (user_email, action, detail, snapshot) VALUES ($1, $2, $3, $4)',
      ['content-script', 'content', `مراجعة الموقع (7 ديسمبر): ${changedSections.length} قسم${settingsChanged ? ' + الإعدادات' : ''}`, JSON.stringify(before)]);
    if (settingsChanged) await client.query('UPDATE site_v2_settings SET data = $1, updated_at = now() WHERE id = 1', [JSON.stringify(after.settings)]);
    for (const x of changedSections) await client.query('UPDATE site_v2_sections SET data = $2, updated_at = now() WHERE id = $1', [x.id, JSON.stringify(x.data)]);
    const draft = await client.query('SELECT data FROM site_v2_drafts WHERE id = 1');
    if (draft.rows[0]) {
      const d = transform(draft.rows[0].data);
      if (!same(d, draft.rows[0].data)) await client.query('UPDATE site_v2_drafts SET data = $1 WHERE id = 1', [JSON.stringify(d)]);
    }
    await client.query('COMMIT');
    console.log('content-dec07: applied (the previous content is in «السجل»)');
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('content-dec07: NOT APPLIED:', e.message);
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => {});
  }
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
