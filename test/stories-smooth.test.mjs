import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readCss } from './read-css.mjs';
import { codeOnly, declsFor, hasClass, readFamily } from './source.mjs';

// Mohamed, Nov 8 2026: «بدي الحركة في التنقل تكون اسهل واسلس» — the stories viewer moves like Instagram's.
// the viewer may split further: read the whole module family, comments stripped
const comp = codeOnly(readFamily('src/components/ClientStories', 'src/components/StoryViewer'));
const css = readCss(new URL('../src/app/globals.css', import.meta.url));

test('smooth stories: a sideways drag turns a cube that follows the finger (transform only, no React render per move)', () => {
  assert.ok(hasClass(comp, 'sview__cube'));
  assert.match(comp, /<Ghost\b[^>]*c=\{clients\[pos\.c\s*-\s*1\]\}[^>]*side=["']prev["']/);
  assert.match(comp, /<Ghost\b[^>]*c=\{clients\[pos\.c\s*\+\s*1\]\}[^>]*side=["']next["']/);
  assert.match(comp, /translateZ\(\$\{-w \/ 2\}px\) rotateY\(\$\{p \* \(rtl \? 90 : -90\)\}deg\)/, 'cube turn mirrors in Arabic');
  assert.match(comp, /p \*= 0\.22/, 'rubber band where there is no neighbour');
  assert.match(comp, /v > 0\.35/, 'a flick turns even when short');
  assert.equal(declsFor(css, '.sview__cube')?.get('transform-style'), 'preserve-3d');
  const rtl = declsFor(css, '.sview[dir="rtl"]');
  assert.equal(rtl?.get('--gn'), '-90deg'); assert.equal(rtl?.get('--gp'), '90deg');
  // keys, the peeks and the auto-advance at a client's end use the same turn
  assert.match(comp, /nextClient\s*=\s*useCallback\([\s\S]{0,120}?pos\.c\s*<\s*clients\.length\s*-\s*1[\s\S]{0,60}?turnTo\(1\)[\s\S]{0,40}?close\(\)/);
});

test('smooth stories: no black flash, sound kept, next video buffered only while open', () => {
  assert.match(comp, /<img\b[^>]*sview__under[^>]*src=\{poster\}/, 'the still frame sits under the video');
  assert.doesNotMatch(comp, /<video key=/, 'one <video> element for every story (src changes, sound permission stays)');
  assert.doesNotMatch(comp, /className=\{'sview__stage'[^>]*key=\{pos\.c\}/, 'the stage is not re-created per client');
  assert.match(comp, /soundPref\s*=\s*\{\s*off:\s*false\s*\}/);
  assert.match(comp, /useState\(soundPref\.off\)/);
  assert.match(comp, /sview__pre[^>]*src=\{nextVideo\}[^>]*preload=["']auto["'][^>]*muted|muted[^>]*sview__pre/);
  assert.match(declsFor(css, '.sview__spin')?.get('animation') ?? '', /sviewin \.2s \.45s both/i, 'the spinner only appears if loading is slow');
});

test('smooth stories: open grows from the tapped ring, close shrinks back; swipe down drags; page never scrolls behind', () => {
  assert.match(comp, /originOf\?\s*:\s*\(c:\s*number\)\s*=>\s*HTMLElement\s*\|\s*null/);
  assert.equal((comp.match(/originOf=\{/g) || []).length, 3, 'every caller passes its ring/tile (the single-video StoryVideo is gone: videos play in VideoPlayer, Nov 11 2026)');
  assert.match(comp, /paint\(0,\s*Math\.max\(0,\s*dy\)\)/, 'the story follows a downward drag');
  assert.match(comp, /addEventListener\(\s*['"]touchmove['"]\s*,\s*still\s*,\s*\{\s*passive:\s*false\s*\}\)/);
  assert.match(comp, /body\.style\.overflow\s*=\s*['"]hidden['"]/);
  const sview = declsFor(css, '.sview');
  assert.equal(sview?.get('touch-action'), 'none'); assert.equal(sview?.get('overscroll-behavior'), 'contain');
  assert.match(comp, /prefers-reduced-motion: reduce/, 'reduced motion: no cube, no zoom');
});

test('smooth stories: a short press is still a tap; a hold pauses and release resumes', () => {
  assert.match(comp, /setHeld\(true\)[\s\S]{0,20}?\},\s*200\)/);
  assert.match(comp, /s0\.held[\s\S]{0,60}?setHeld\(false\)[\s\S]{0,40}?pressed\s*>\s*320[\s\S]{0,20}?return/);
  assert.match(comp, /fromStart\s*<\s*\(e\.pointerType\s*===\s*['"]mouse['"]\s*\?\s*0\.5\s*:\s*0\.3\)\)\s*prev\(\);?\s*else\s*next\(\)/);
});
