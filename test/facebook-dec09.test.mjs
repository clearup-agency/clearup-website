import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path, { sep } from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
const out = path.join(mkdtempSync(path.join(tmpdir(), 'cu-fb-')), 'm.mjs');
buildSync({ stdin: { contents: "export * from './src/lib/links.ts'; export { playable } from './src/lib/video.ts'; export { storyEmbed } from './src/lib/cdn.ts';", resolveDir: root, loader: 'ts' }, bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent' });
const { facebookVideo, facebookEmbedSrc, linkSource, normalizeLink, splitLinks, playable, storyEmbed } = await import(pathToFileURL(out).href);

/* Dec 9, 2026 (Mohamed): a video can be added from an Instagram, Facebook or Drive link. */
test('facebook: watch, reel, page video, share and fb.watch links are recognised', () => {
  for (const u of [
    'https://www.facebook.com/watch/?v=1234567890123&ref=sharing',
    'https://m.facebook.com/watch/?v=1234567890123',
    'https://www.facebook.com/reel/1234567890123?mibextid=x',
    'https://www.facebook.com/clearup.agency/videos/1234567890123/',
    'https://www.facebook.com/share/v/1AbCdEfGh/',
    'https://www.facebook.com/share/r/1AbCdEfGh/?mibextid=x',
    'https://fb.watch/xYz12AbC_/',
    'https://www.facebook.com/video.php?v=1234567890123',
    'facebook.com/watch/?v=1234567890123',
  ]) {
    const n = normalizeLink(u);
    assert.ok(facebookVideo(n), u);
    assert.equal(linkSource(n), 'facebook', u);
    assert.ok(playable(n), u);
    assert.equal(storyEmbed(n)?.kind, 'facebook', u);
  }
});
test('facebook: a page, a profile or a non-video link is not a video', () => {
  for (const u of ['https://www.facebook.com/clearup.agency', 'https://www.facebook.com/', 'https://example.com/watch/?v=1']) assert.equal(facebookVideo(u), null, u);
});
test('facebook: the embed address carries the clean link, encoded', () => {
  const v = facebookVideo('https://www.facebook.com/reel/1234567890123?mibextid=x');
  assert.equal(v.url, 'https://www.facebook.com/reel/1234567890123/');
  assert.ok(facebookEmbedSrc(v.url).startsWith('https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1234567890123%2F'));
});
test('facebook: found inside a pasted message with other links', () => {
  assert.deepEqual(splitLinks('شوف https://fb.watch/xYz12AbC_/ و https://youtu.be/dQw4w9WgXcQ'), ['https://fb.watch/xYz12AbC_/', 'https://youtu.be/dQw4w9WgXcQ']);
});
