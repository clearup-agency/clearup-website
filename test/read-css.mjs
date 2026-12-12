import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// globals.css / admin.css are now @import lists over part files in styles/ (split for size,
// same rules in the same order). Tests that assert on the CSS text read the concatenated
// parts in import order, which is byte-identical to the old single file.
export function readCss(entry) {
  const file = entry instanceof URL ? fileURLToPath(entry) : entry;
  const text = readFileSync(file, 'utf8');
  const imports = [...text.matchAll(/@import\s+['"](\.[^'"]+)['"]\s*;/g)].map((m) => m[1]);
  if (!imports.length) return text;
  return imports.map((p) => readCss(path.join(path.dirname(file), p))).join('');
}
