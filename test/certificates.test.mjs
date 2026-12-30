import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';

// Certificate verification: codes are unguessable and forgiving to type, the admin's input is
// cleaned field by field, and /verify is slowed per visitor against guessing.
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
const dir = mkdtempSync(path.join(tmpdir(), 'cu-cert-'));
const bundle = (entry, name) => {
  const out = path.join(dir, name);
  buildSync({
    entryPoints: [root + entry], bundle: true, format: 'esm', platform: 'node', outfile: out,
    alias: { '@': root + 'src', 'server-only': root + 'test/stubs/server-only.mjs' }, logLevel: 'silent', banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
  });
  return import(pathToFileURL(out).href);
};
const code = await bundle('src/lib/certificate-code.ts', 'code.mjs');
const certs = await bundle('src/lib/certificates.ts', 'certificates.mjs');

test('a typed code is forgiven: any case, spaces, or missing dashes land on the stored code', () => {
  assert.equal(code.normalizeCertificateCode('CLR-2026-4F8K-2Q7M'), 'CLR-2026-4F8K-2Q7M');
  assert.equal(code.normalizeCertificateCode('clr-2026-4f8k-2q7m'), 'CLR-2026-4F8K-2Q7M');
  assert.equal(code.normalizeCertificateCode(' clr 2026 4f8k 2q7m '), 'CLR-2026-4F8K-2Q7M');
  assert.equal(code.normalizeCertificateCode('CLR20264F8K2Q7M'), 'CLR-2026-4F8K-2Q7M');
});

test('look-alikes and junk are not codes', () => {
  for (const bad of ['', 'hello', 'CLR-2026-4F8K', 'CLR-2026-4F8K-2Q7', 'CLR-2026-0O1I-2Q7M', 'XXX-2026-4F8K-2Q7M']) {
    assert.equal(code.normalizeCertificateCode(bad), null, bad);
  }
});

test('generated codes match the printed shape and do not repeat', () => {
  const seen = new Set();
  for (let i = 0; i < 500; i++) {
    const c = certs.generateCertificateCode(2026);
    assert.ok(code.isCertificateCode(c), c);
    assert.ok(c.startsWith('CLR-2026-'), c);
    seen.add(c);
  }
  assert.equal(seen.size, 500);
});

test('admin input is cleaned; a missing name, course, date or bad hours is refused in Arabic', () => {
  const ok = certs.cleanCertificateInput({
    studentName: '  رنا   محمود الشريف ', courseName: 'الذكاء الاصطناعي التطبيقي للمؤسسات',
    cohort: 'الدفعة الثالثة', hours: '30', trainerName: 'م. محمد سالم', issuedAt: '2026-12-21',
  });
  assert.deepEqual(ok, {
    studentName: 'رنا محمود الشريف', courseName: 'الذكاء الاصطناعي التطبيقي للمؤسسات',
    cohort: 'الدفعة الثالثة', hours: 30, trainerName: 'م. محمد سالم', issuedAt: '2026-12-21',
  });
  assert.equal(certs.cleanCertificateInput({ studentName: 'أ ب', courseName: 'دورة', issuedAt: '2026-01-01', hours: '' }).hours, null);
  assert.throws(() => certs.cleanCertificateInput({ courseName: 'دورة', issuedAt: '2026-01-01' }), /اسم الطالب/);
  assert.throws(() => certs.cleanCertificateInput({ studentName: 'أ ب', issuedAt: '2026-01-01' }), /اسم الدورة/);
  assert.throws(() => certs.cleanCertificateInput({ studentName: 'أ ب', courseName: 'دورة', issuedAt: '21/12/2026' }), /تاريخ إصدار/);
  assert.throws(() => certs.cleanCertificateInput({ studentName: 'أ ب', courseName: 'دورة', issuedAt: '2026-01-01', hours: '1.5' }), /عدد الساعات/);
});

test('/verify slows a hammering visitor, and only that visitor', () => {
  const ip = '203.0.113.9';
  for (let i = 0; i < 30; i++) assert.equal(certs.verifyRateLimited(ip, 1_000_000 + i), false);
  assert.equal(certs.verifyRateLimited(ip, 1_000_100), true);
  assert.equal(certs.verifyRateLimited('203.0.113.10', 1_000_100), false);
  assert.equal(certs.verifyRateLimited(ip, 1_000_000 + 61_000), false); // a new minute, a fresh count
});
