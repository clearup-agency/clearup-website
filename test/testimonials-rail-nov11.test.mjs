import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readCss } from './read-css.mjs';
import { codeOnly, cssRules, declsFor, hasClass, readFamily, tagCount } from './source.mjs';

// Nov 11, 2026 — Mohamed: «عملاؤنا يحكون» videos were huge (2 cards stretched to half the width each) and a click
// opened a story that stopped/closed at the end. Fixed-size cards in one sideways row; a click plays in the card.
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const css = readCss(new URL('../src/app/globals.css', import.meta.url));
const proof = codeOnly(readFamily('src/components/pages/Proof'));
const card = codeOnly(readFamily('src/components/pages/TestimonialCard'));
const player = codeOnly(readFamily('src/components/VideoPlayer'));
const rail = codeOnly(readFamily('src/components/pages/TestimonialRail'));

test('the section is one row of fixed-size cards: 4 on a laptop, 3 on a tablet, ~1.4 on a phone', () => {
  assert.ok(tagCount(proof, 'TestimonialRail') >= 1);
  assert.ok(hasClass(rail, 'tvcards') && hasClass(rail, 'tvrail__track'));
  const track = declsFor(css, '.tvcards.tvrail__track', { topLevel: true });
  assert.equal(track?.get('grid-auto-flow'), 'column');
  assert.equal(track?.get('grid-auto-columns'), 'calc((100% - 3 * var(--gap-card))/4)');
  assert.equal(track?.get('overflow-x'), 'auto');
  assert.equal(track?.get('scroll-snap-type'), 'x mandatory');
  assert.equal(declsFor(css, '.tvcards.tvrail__track', { media: 'max-width: 1100px' })?.get('grid-auto-columns'),
    'calc((100% - 2 * var(--gap-card))/3)');
  assert.equal(declsFor(css, '.tvcards.tvrail__track', { media: 'max-width: 760px' })?.get('grid-auto-columns'), 'min(70%,280px)');
  // never the old stretch-to-fill grid for this row
  for (const r of cssRules(css)) {
    if (r.selectors.some((sel) => sel.includes('.tvrail__track'))) assert.doesNotMatch(r.decls.get('grid-auto-columns') ?? '', /1fr/);
  }
});

test('arrows on a laptop (RTL-aware), hidden on touch; they only show when the row overflows', () => {
  assert.match(rail, /st\.over\s*&&/);
  assert.match(rail, /direction\s*===\s*['"]rtl['"]/);
  assert.equal(declsFor(css, '.tvrail__btn', { media: 'hover: none' })?.get('display'), 'none');
});

test('a click plays the video with controls (Nov 14: in its own story-like window); no story viewer for a video or YouTube link', () => {
  assert.ok(tagCount(card, 'VideoPlayer') >= 1);
  assert.equal(tagCount(card, 'StoryVideo'), 0);
  assert.match(player, /<video\b[^>]*\bcontrols\b[^>]*\bautoPlay\b[^>]*\bplaysInline\b|<video\b[^>]*\bplaysInline\b[^>]*\bcontrols\b/);
  assert.doesNotMatch(player, /onEnded/);
  assert.equal(declsFor(css, '.tvcard.is-playing .tvcard__body')?.get('display'), 'none');
  // an Instagram reel (the live testimonials are reels): its own player in a plain modal, no 15 s story clock
  assert.match(player, /on\s*&&\s*win\s*&&\s*createPortal/);
  assert.doesNotMatch(player, /setTimeout|EMBED_MS/);
});

// Nov 11, 2026 (later) — Mohamed: «أول ما يفتح الفيديو بدي يشتغل مباشرة». The reels are now stored as mp4 files
// next to their Instagram link; a click starts the file inside the tap, with sound, muted only if the browser says no.
test('a click starts the stored video inside the tap, with sound; muted only as a fallback; Instagram stays the fallback', () => {
  const schema = JSON.parse(read('../src/admin/schema.json'));
  const cs = schema.sections.find((s) => s.name === 'caseStudy');
  const vids = cs.fields.find((f) => f.name === 'videos');
  const sub = vids.of[0].fields.map((f) => f.name);
  assert.ok(sub.includes('url') && sub.includes('file'), 'the admin edits both the link and the mp4 file');
  assert.match(player, /flushSync\(\s*\(\s*\)\s*=>\s*setOn\(true\)\s*\)/);
  assert.match(player, /v\.muted\s*=\s*false;[\s\S]{0,120}?v\.play\(\)\?\.catch\([\s\S]{0,60}?v\.muted\s*=\s*true;[\s\S]{0,30}?v\.play\(\)/);
  assert.match(player, /storyEmbed\(item\?\.link\)/);
  const clients = codeOnly(read('../src/lib/clients.ts'));
  assert.match(clients, /typeof\s+v\.file\?\.url\s*===\s*['"]string['"]\s*&&\s*v\.file\.url\s*\?\s*v\.file\.url/);
});

// Nov 11, 2026 (Mohamed: «ما بدي تكرار في العناصر، بدي أشغل component واحد»): ONE video component everywhere
test('one video component: every video card and player on the site is VideoPlayer; the copies are gone', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const root = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
  for (const f of ['src/components/pages/TestimonialPlayer.tsx', 'src/components/pages/VideoFacade.tsx']) assert.ok(!fs.existsSync(path.join(root, f)), f + ' is deleted');
  const users = { 'src/components/pages/TestimonialCard.tsx': 1, 'src/components/pages/CasePage.tsx': 3, 'src/components/Offerings.tsx': 1, 'src/components/ClipCard.tsx': 1, 'src/components/Stories.tsx': 2 };
  for (const [f, n] of Object.entries(users)) {
    const src = codeOnly(fs.readFileSync(path.join(root, f), 'utf8'));
    assert.equal(tagCount(src, 'VideoPlayer'), n, f);
    assert.doesNotMatch(src, /<video[\s>]|<iframe[\s>]|StoryVideo|VideoFacade|TestimonialPlayer|createPortal|<dialog[\s>]/, f + ' has no player of its own');
  }
  const stories = codeOnly(readFamily('src/components/ClientStories', 'src/components/StoryViewer'));
  assert.doesNotMatch(stories, /export\s+function\s+StoryVideo\b/);
  // only VideoPlayer, the works story viewer and the «فيديو» sections' player put a <video> on the public pages
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const withVideo = walk(path.join(root, 'src/components')).filter((f) => /\.tsx$/.test(f) && /<video[\s>]/.test(codeOnly(fs.readFileSync(f, 'utf8')))).map((f) => path.relative(root, f)).sort();
  // Dec 7, 2026 (approved board 1): the «فيديو» sections' in-page player (16:9 or 9:16, a cover, plays in place —
  // also Drive / Instagram / YouTube links) is the one other player (ClientStories' <video> now lives in StoryViewer.tsx)
  assert.deepEqual(withVideo, ['src/components/StoryViewer.tsx', 'src/components/VideoPlayer.tsx', 'src/components/v3/VideoEmbed.tsx']);
  const vp = codeOnly(readFamily('src/components/VideoPlayer'));
  assert.match(vp, /variant\?\s*:\s*['"]card['"]\s*\|\s*['"]clip['"]/);
  assert.match(vp, /target\s*=\s*["']_blank["'][^>]*rel\s*=\s*["']noopener["']|rel\s*=\s*["']noopener["'][^>]*target\s*=\s*["']_blank["']/, 'a plain link opens in a new tab');
});
