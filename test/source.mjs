// Helpers for the tests that must read source/CSS because the thing they guard has no
// importable behaviour (a CSS rule, a JSX wiring choice, a security header in config).
// They exist so those assertions match *meaning*, not formatting: declaration order,
// whitespace and quote style may change, and code may move into a sibling module
// (ClientStories.tsx → ClientStories.shared.ts, globals.css → styles/*.css) without
// a harmless refactor turning the suite red.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('..', import.meta.url));
export const readSrc = (rel) => readFileSync(path.join(root, rel), 'utf8');

const walk = (dir) => readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])).sort();

/** Every source file under a directory, concatenated (for "only X does Y" / "no Z anywhere" guards). */
export function readTree(relDir, exts = ['.ts', '.tsx']) {
  return walk(path.join(root, relDir))
    .filter((f) => exts.some((x) => f.endsWith(x)))
    .map((f) => readFileSync(f, 'utf8')).join('\n');
}

/** A module and its split siblings: readFamily('src/components/ClientStories') reads
 *  ClientStories.tsx + ClientStories.shared.ts + any future ClientStories.*.ts(x).
 *  Pass several bases to cover a component plus its extracted parts. */
export function readFamily(...bases) {
  const files = new Set();
  for (const base of bases) {
    const dir = path.join(root, path.dirname(base));
    const stem = path.basename(base);
    for (const f of readdirSync(dir)) {
      if ((f === stem + '.ts' || f === stem + '.tsx' || f.startsWith(stem + '.')) && /\.tsx?$/.test(f)) {
        files.add(path.join(dir, f));
      }
    }
  }
  return [...files].sort().map((f) => readFileSync(f, 'utf8')).join('\n');
}

/** Source with comments removed (strings kept), so "X is gone" guards don't trip on a
 *  comment that merely mentions X, and "X is present" can't be satisfied by a comment. */
export function codeOnly(src) {
  let out = '';
  for (let i = 0; i < src.length; i++) {
    const c = src[i], n = src[i + 1];
    if (c === '/' && n === '*') { i = src.indexOf('*/', i + 2); if (i < 0) break; i++; continue; }
    if (c === '/' && n === '/') { const e = src.indexOf('\n', i); i = e < 0 ? src.length : e - 1; continue; }
    if (c === "'" || c === '"' || c === '`') {
      let j = i + 1;
      while (j < src.length && src[j] !== c) { if (src[j] === '\\') j++; j++; }
      out += src.slice(i, j + 1); i = j; continue;
    }
    out += c;
  }
  return out;
}

/** A JSX className carrying this class, whatever the quote/brace style around it. */
export const hasClass = (src, cls) =>
  new RegExp(`className\\s*=\\s*(?:\\{[^}]*?)?["'\`][^"'\`]*\\b${cls.replace(/[-]/g, '\\-')}\\b`).test(src);
/** How many times a component tag is rendered (<VideoPlayer …). */
export const tagCount = (src, name) => (src.match(new RegExp(`<${name}[\\s/>]`, 'g')) ?? []).length;

// ---- CSS: parse rules instead of matching one exact formatting of them ----

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const normVal = (s) => norm(s).replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').replace(/\s*([,:])\s*/g, '$1').replace(/\s*\/\s*/g, '/').replace(/\s+!important/g, '!important').toLowerCase();

function parseDecls(body) {
  const decls = new Map();
  for (const part of body.split(';')) {
    const i = part.indexOf(':');
    if (i < 0) continue;
    const prop = part.slice(0, i).trim().toLowerCase();
    if (prop) decls.set(prop, normVal(part.slice(i + 1)));
  }
  return decls;
}

/** Flat rule list: [{ selectors, decls: Map, media }] — @media/@supports context is
 *  recorded on each inner rule; @keyframes bodies are returned via keyframes() instead. */
export function cssRules(css) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [];
  const scan = (s, media) => {
    let i = 0;
    while (i < s.length) {
      const open = s.indexOf('{', i);
      if (open < 0) break;
      const prelude = norm(s.slice(i, open));
      let depth = 1, j = open + 1;
      while (j < s.length && depth) { if (s[j] === '{') depth++; else if (s[j] === '}') depth--; j++; }
      const body = s.slice(open + 1, j - 1);
      if (/^@(media|supports)\b/.test(prelude)) scan(body, media ? `${media} and ${prelude}` : prelude);
      else if (prelude && !prelude.startsWith('@')) {
        // split the selector list on top-level commas only (:is(a, b) keeps its commas)
        const selectors = [];
        let depth = 0, cur = '';
        for (const ch of prelude) {
          if (ch === '(' || ch === '[') depth++;
          if (ch === ')' || ch === ']') depth--;
          if (ch === ',' && depth === 0) { selectors.push(norm(cur)); cur = ''; } else cur += ch;
        }
        if (cur.trim()) selectors.push(norm(cur));
        rules.push({ selectors, decls: parseDecls(body), media });
      }
      i = j;
    }
  };
  scan(text, null);
  return rules;
}

/** Merged declarations for one exact selector (later rules win, as in the cascade).
 *  opts.media: only rules inside a media query containing this text (e.g. 'max-width: 760px');
 *  opts.topLevel: only rules outside any media query. Returns null when no rule matches. */
export function declsFor(css, selector, opts = {}) {
  const want = norm(selector);
  let merged = null;
  for (const r of cssRules(css)) {
    if (!r.selectors.includes(want)) continue;
    if (opts.media && !(r.media ?? '').includes(opts.media)) continue;
    // a reduced-motion override nested in the same media query is not the normal rule
    if ((r.media ?? '').includes('prefers-reduced-motion') && !(opts.media ?? '').includes('prefers-reduced-motion')) continue;
    if (opts.topLevel && r.media) continue;
    merged = new Map([...(merged ?? []), ...r.decls]);
  }
  return merged;
}

/** The declaration map of the LAST rule for a selector (cascade winner for that rule). */
export function lastDeclsFor(css, selector, opts = {}) {
  const want = norm(selector);
  let last = null;
  for (const r of cssRules(css)) {
    if (!r.selectors.includes(want)) continue;
    if (opts.media && !(r.media ?? '').includes(opts.media)) continue;
    if ((r.media ?? '').includes('prefers-reduced-motion') && !(opts.media ?? '').includes('prefers-reduced-motion')) continue;
    if (opts.topLevel && r.media) continue;
    last = r.decls;
  }
  return last;
}

/** Normalised @keyframes body, e.g. keyframes(css, 'marquee') → 'from{transform:…}to{…}'. */
export function keyframes(css, name) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const m = text.match(new RegExp(`@keyframes\\s+${name}\\s*\\{`));
  if (!m) return null;
  let depth = 1, j = m.index + m[0].length;
  const start = j;
  while (j < text.length && depth) { if (text[j] === '{') depth++; else if (text[j] === '}') depth--; j++; }
  return normVal(text.slice(start, j - 1)).replace(/\s*([{}])\s*/g, '$1').replace(/;}/g, '}');
}
