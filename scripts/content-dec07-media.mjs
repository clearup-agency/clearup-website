// Dec 7, 2026 media fix (Mohamed's voice note): the videos on the newest pages were embedded from
// Instagram / Google Drive (they played in those sites' iframe chrome). The source files are now
// hosted on the site's Cloudinary like the hero and the Mishwar reels; this points each video item's
// «file» at the hosted mp4, so the site's own player (cover + play in place) shows them.
// The link stays on the item as the source reference; the player prefers «file».
// Idempotent: re-running changes nothing. One transaction; the previous content is kept in site_v2_versions.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const CLD = 'https://res.cloudinary.com/smxxrryc/video/upload/clearup/site/';
// link (exact, or the Drive file id inside it) → hosted file
const MAP = [
  ['instagram.com/p/DgS3T99x5d8', CLD + 'ig_not_ready.mp4'],
  ['1XfDijAiLybzQ3LkoMPmFPdr2Sri-sBOp', CLD + 'her_story_1.mp4'],
  ['1a0R-TW9t9ZwTm4e5yCPrmyXOi73IsLPs', CLD + 'her_story_2.mp4'],
  ['1Lj5iDxrWsQ3o6owOGlpzDtJ4oTS4acRw', CLD + 'her_story_3.mp4'],
];
const fileFor = (link) => (typeof link === 'string' ? (MAP.find(([k]) => link.includes(k)) || [])[1] : undefined);

export function transform(snap) {
  const changes = [];
  const walk = (v, where) => {
    if (Array.isArray(v)) return v.map((x) => walk(x, where));
    if (v && typeof v === 'object') {
      if (v._type === 'video' || (typeof v.link === 'string' && fileFor(v.link))) {
        const file = fileFor(v.link);
        if (file && v.file !== file) {
          changes.push({ where, link: v.link, from: v.file || '', to: file });
          return { ...v, file };
        }
        return v;
      }
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, where)]));
    }
    return v;
  };
  const content = {
    settings: snap.settings,
    sections: snap.sections.map((s) => ({ ...s, data: walk(s.data, `${s.page}/${s.id}`) })),
  };
  return { content, changes };
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

async function main() {
  const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  const apply = process.argv.includes('--apply');
  if (args.length >= 2) { // snapshot mode: in.json out.json
    const snap = JSON.parse(fs.readFileSync(args[0], 'utf8'));
    const { content, changes } = transform(snap);
    fs.writeFileSync(args[1], JSON.stringify(content, null, 1));
    console.log(`content-dec07-media: ${changes.length} video item(s) pointed at hosted files`);
    for (const c of changes) console.log(`- ${c.where}\n    link: ${c.link}\n    file: ${c.from} -> ${c.to}`);
    return;
  }
  const url = process.env.DATABASE_URL;
  if (!url) { console.log('content-dec07-media: no DATABASE_URL — run with --env-file=.env.local'); return; }
  const { default: pg } = await import('pg');
  const { pgSsl } = await import('./db-ssl.mjs');
  const client = new pg.Client({ connectionString: url, ssl: pgSsl(url) });
  try {
    await client.connect();
    await client.query('BEGIN');
    const s = await client.query('SELECT data FROM site_v2_settings WHERE id = 1');
    const rows = await client.query('SELECT id, page, type, hidden, data FROM site_v2_sections ORDER BY position');
    const before = { settings: s.rows[0]?.data ?? {}, sections: rows.rows.map((r) => ({ id: r.id, type: r.type, hidden: r.hidden, data: r.data, page: r.page })) };
    if (!before.sections.length) { await client.query('ROLLBACK'); console.log('content-dec07-media: no content — skipped'); return; }
    const { content, changes } = transform(before);
    console.log(`content-dec07-media: ${changes.length} video item(s) pointed at hosted files`);
    for (const c of changes) console.log(`- ${c.where}\n    link: ${c.link}\n    file: ${c.from} -> ${c.to}`);
    if (!apply || !changes.length) {
      await client.query('ROLLBACK');
      console.log(apply ? 'content-dec07-media: already applied — nothing to do' : 'dry run — nothing written (add --apply)');
      return;
    }
    await client.query('INSERT INTO site_v2_versions (user_email, action, detail, snapshot) VALUES ($1, $2, $3, $4)',
      ['content-script', 'content', `استضافة فيديوهات الصفحات الجديدة (7 ديسمبر): ${changes.length} فيديو`, JSON.stringify(before)]);
    for (const [i, x] of content.sections.entries()) {
      const o = before.sections[i];
      if (!same(o.data, x.data)) await client.query('UPDATE site_v2_sections SET data = $2, updated_at = now() WHERE id = $1', [x.id, JSON.stringify(x.data)]);
    }
    await client.query('COMMIT');
    console.log('content-dec07-media: applied (previous content in «السجل»). Live on the next deploy or «نشر».');
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('content-dec07-media: NOT APPLIED:', e.message);
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => {});
  }
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
