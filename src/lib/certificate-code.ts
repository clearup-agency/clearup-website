/* Certificate codes: CLR-YYYY-XXXX-XXXX, printed on the certificate next to its QR.
   The 8 random characters come from an alphabet without look-alikes (no 0/O, 1/I/L),
   so a code read off paper and typed by hand still lands on the right certificate.
   Pure helpers only — generation (node:crypto) lives in src/lib/certificates.ts. */

export const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
export const CODE_RE = /^CLR-\d{4}-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}$/;

/** What a visitor typed or scanned → the stored form, or null when it cannot be a code.
 *  Forgiving on purpose: any case, spaces, missing dashes, or just the 8 random characters. */
export function normalizeCertificateCode(raw: string): string | null {
  const cleaned = String(raw ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const m = cleaned.match(/^CLR(\d{4})([23456789ABCDEFGHJKMNPQRSTUVWXYZ]{8})$/);
  if (!m) return null;
  return `CLR-${m[1]}-${m[2].slice(0, 4)}-${m[2].slice(4)}`;
}

export const isCertificateCode = (code: string) => CODE_RE.test(code);

/** The public address a QR opens. */
export const verifyPath = (code: string) => `/verify/${code}/`;
