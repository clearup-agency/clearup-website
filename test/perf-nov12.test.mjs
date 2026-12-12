import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readCss } from './read-css.mjs';
import { codeOnly, declsFor, readFamily, readTree } from './source.mjs';

// Nov 12, 2026 speed pass (Lighthouse): the first big picture of a page is fetched first and at the size the
// phone needs; the Cloudinary connection opens early; the small source line on the dark stats band passes 4.5:1.

test('hero clip poster: high priority + responsive sizes', () => {
  const clip = codeOnly(readFamily('src/components/ClipCard'));
  assert.match(clip, /\bpriority\s*=\s*\{\{[^}]*\bsizes\s*:/);
  const vp = codeOnly(readFamily('src/components/VideoPlayer'));
  assert.match(vp, /fetchPriority\s*:\s*['"]high['"]/);
  assert.match(vp, /\[\s*360\s*,\s*480\s*,\s*w\s*\]/);
  // without `priority` nothing changes: cards stay lazy, the clip stays eager
  assert.match(vp, /loading\s*:\s*\(?\s*variant\s*===\s*['"]clip['"]\s*\?\s*['"]eager['"]\s*:\s*['"]lazy['"]/);
});

test('case page top video / cover: high priority + srcset', () => {
  const cp = codeOnly(readFamily('src/components/pages/CasePage'));
  assert.match(cp, /vf--big[^>]*\bpriority\s*=/);
  assert.match(cp, /cs__cover[^>]*\bsrcSet\s*=/);
});

test('Cloudinary preconnect in the site layout', () => {
  assert.match(codeOnly(readTree('src/app/[lang]')), /preconnect\s*\(\s*['"]https:\/\/res\.cloudinary\.com['"]\s*\)/);
});

test('stats source line contrast (parsed colour × opacity over #0d0a18 ≥ 4.5:1)', () => {
  const css = readCss(new URL('../src/app/globals.css', import.meta.url));
  const opacity = Number(declsFor(css, '.xstat__l em', { topLevel: true })?.get('opacity'));
  const colour = declsFor(css, '.xstat__l', { topLevel: true })?.get('color') ?? '';
  const m = colour.match(/rgba\((\d+),(\d+),(\d+),([\d.]+)\)/);
  assert.ok(m && opacity > 0, `parsed colour ${colour} opacity ${opacity}`);
  const a = Number(m[4]) * opacity;
  const bg = [13, 10, 24];
  const fg = bg.map((c, i) => Math.round(Number(m[i + 1]) * a + c * (1 - a)));
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const ratio = (L(...fg) + 0.05) / (L(...bg) + 0.05);
  assert.ok(ratio >= 4.5, `contrast ${ratio.toFixed(2)}`);
});
