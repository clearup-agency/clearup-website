// «أعمال العملاء (ستوري)» — the Instagram-style client works section (Nov 7, 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readCss } from './read-css.mjs';
import { codeOnly, declsFor, hasClass, readFamily, readTree } from './source.mjs';
import { SAMPLE_STORY_CLIENTS } from '../src/lib/stories-sample.ts';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const schema = JSON.parse(read('src/admin/schema.json'));
const css = readCss(new URL('../src/app/globals.css', import.meta.url));
const comp = codeOnly(readFamily('src/components/ClientStories', 'src/components/StoryViewer'));
const pages = codeOnly(read('src/lib/pages.ts'));

test('stories: the admin can add clients (name + logo) and ordered works (image, video or link)', () => {
  const t = schema.sections.find((s) => s.name === 'clientStoriesSection');
  assert.ok(t, 'section type exists');
  const clients = t.fields.find((f) => f.name === 'clients');
  assert.equal(clients.type, 'array');
  const client = clients.of[0];
  assert.deepEqual(client.fields.map((f) => f.name).slice(0, 3), ['name', 'logo', 'items']);
  for (const n of ['slug', 'testimonial', 'story']) assert.ok(client.fields.some((f) => f.name === n), n);
  assert.equal(client.fields.find((f) => f.name === 'logo').options.compress, 'logo');
  const item = client.fields.find((f) => f.name === 'items');
  assert.equal(item.options.bulk, 'story');
  const names = item.of[0].fields.map((f) => f.name);
  for (const n of ['image', 'video', 'link', 'caption', 'duration']) assert.ok(names.includes(n), n);
  assert.ok(t.fields.some((f) => f.name === 'mirror'), 'the Work page can mirror the Home clients');
  assert.match(codeOnly(readFamily('src/admin/ui/LiveEditor')), /['"]clientStoriesSection['"]/, 'offered under «إضافة قسم»');
});

test('stories: rendered on Home (after the results) and on Work, from the same clients', () => {
  assert.match(codeOnly(readFamily('src/components/Sections')), /case\s+['"]clientStoriesSection['"]\s*:/);
  assert.match(pages, /row\(\s*['"]home['"]\s*,\s*['"]clientStoriesSection['"]/);
  assert.match(pages, /row\(\s*['"]work['"]\s*,\s*['"]clientStoriesSection['"]\s*,\s*\{[^}]*mirror:\s*true/);
  assert.ok(pages.search(/['"]proofSection['"]/) < pages.search(/row\(\s*['"]home['"]\s*,\s*['"]clientStoriesSection['"]/));
});

test('stories: placeholders are clearly samples, hosted on Cloudinary (no media in the repo, no real brands)', () => {
  assert.equal(SAMPLE_STORY_CLIENTS.length, 5);
  const urls = [];
  const walk = (v) => { if (typeof v === 'string' && v.startsWith('https://')) urls.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk(SAMPLE_STORY_CLIENTS);
  assert.ok(urls.length >= 15);
  for (const u of urls) assert.match(u, /^https:\/\/res\.cloudinary\.com\/[^/]+\/(image|video)\/upload\/.*\/clearup\/stories-sample\//);
  for (const c of SAMPLE_STORY_CLIENTS) {
    assert.match(c.name.ar, /تجريبي/);
    assert.match(c.name.en, /^Sample client/);
  }
});

test('stories viewer: IG controls — bars, 5 s images, tap zones, hold, swipe, keyboard, close, RTL-aware', () => {
  assert.match(comp, /IMAGE_MS\s*=\s*5000\b/);
  assert.ok(hasClass(comp, 'sview__bars'));
  assert.match(comp, /fromStart\s*<\s*\(e\.pointerType\s*===\s*['"]mouse['"]\s*\?\s*0\.5\s*:\s*0\.3\)\)\s*prev\(\);?\s*else\s*next\(\)/, 'finger: start third back; mouse: halves');
  assert.match(comp, /setHeld\(true\)/, 'hold pauses');
  assert.match(comp, /tr\.dy\s*>\s*110/, 'swipe down closes');
  assert.match(comp, /\(rtl\s*\?\s*dx\s*:\s*-dx\)\s*\/\s*w/, 'swipe direction mirrors in Arabic');
  assert.match(comp, /e\.key\s*===\s*['"]Escape['"]/);
  assert.match(comp, /rtl\s*\?\s*['"]ArrowLeft['"]\s*:\s*['"]ArrowRight['"]/);
  assert.match(comp, /aria-modal\s*=\s*["']true["']/);
  assert.match(comp, /onEnded\s*=\s*\{next\}/, 'videos play their own length');
  for (const k of ['close', 'next', 'prev', 'pause', 'mute']) assert.ok((comp.match(new RegExp(`\\b${k}:\\s*['"]`, 'g')) ?? []).length >= 2, `${k} labelled in ar + en`);
});

test('stories viewer: desktop arrows step works of the same client (like Instagram); neighbour rings jump clients', () => {
  assert.match(comp, /sview__side--prev[^>]*onClick=\{prev\}[^>]*disabled=\{pos\.c\s*===\s*0\s*&&\s*pos\.i\s*===\s*0\}[^>]*aria-label=\{t\.prev\}/);
  assert.match(comp, /sview__side--next[^>]*onClick=\{next\}[^>]*aria-label=\{t\.next\}/);
  assert.match(comp, /<Peek\b[^>]*c=\{clients\[pos\.c\s*-\s*1\]\}[^>]*side=["']prev["'][^>]*label=\{t\.prevClient\}[^>]*onClick=\{prevClient\}/);
  assert.match(comp, /<Peek\b[^>]*c=\{clients\[pos\.c\s*\+\s*1\]\}[^>]*side=["']next["'][^>]*label=\{t\.nextClient\}[^>]*onClick=\{nextClient\}/);
  // the last work of a client rolls on to the next client; the first work goes back to the previous client's last work
  assert.match(comp, /pos\.i\s*<\s*items\.length\s*-\s*1[\s\S]{0,40}?go\(pos\.c,\s*pos\.i\s*\+\s*1\)[\s\S]{0,30}?nextClient\(\)/);
  assert.match(comp, /pos\.c\s*>\s*0[\s\S]{0,40}?turnTo\(-1,\s*clients\[pos\.c\s*-\s*1\]\.items\.length\s*-\s*1\)/);
  assert.equal(declsFor(css, '.sview__side')?.get('display'), 'none', 'phones keep tap/swipe only');
  assert.equal(declsFor(css, '.sview__peek')?.get('display'), 'none');
});

test('stories: page weight — only small lazy logos load with the page; media only once a story opens', () => {
  assert.match(comp, /cdnImage\(c\.logo\.src,\s*160,\s*true\)/);
  assert.match(comp, /loading\s*=\s*["']lazy["']/);
  assert.match(comp, /\{\s*open\s*&&\s*createPortal\(/, 'the viewer (and its media) exists only while open');
  assert.match(comp, /preload\(items\[pos\.i\s*\+\s*1\]/, 'only the next item is preloaded');
});

test('stories: imports are compressed by Cloudinary before storing (incoming transformations)', () => {
  const media = codeOnly(readFamily('src/admin/media'));
  const preset = (name) => media.match(new RegExp(`['"]${name}['"]\\s*:\\s*\\{([^}]*)\\}`))?.[1] ?? '';
  assert.match(preset('story-image'), /transformation:\s*['"]c_limit,w_1080,h_1920\/q_75['"]/);
  assert.match(preset('story-image'), /format:\s*['"]webp['"]/);
  assert.match(preset('story-video'), /transformation:\s*['"]c_limit,w_720,h_1280\/vc_h264:main:3\.1,ac_aac,br_1200k['"]/);
  assert.match(preset('story-video'), /format:\s*['"]mp4['"]/);
  assert.match(preset('story-video'), /async:\s*['"]true['"]/);
  assert.match(media, /driveDownloadUrl/);
  assert.match(codeOnly(readTree('src/app/api/admin/import')), /currentAdmin\s*\(\s*\)/, 'import is admin-only');
});

test('stories: yellow and the gradient ring stay on the dark band', () => {
  assert.match(declsFor(css, '.cstories')?.get('background') ?? '', /var\(--ink\)/);
  assert.match(declsFor(css, '.sring__ring')?.get('background') ?? '',
    /conic-gradient\(from 210deg,var\(--purple\),var\(--violet\),var\(--lav\),var\(--yellow\)/);
});
