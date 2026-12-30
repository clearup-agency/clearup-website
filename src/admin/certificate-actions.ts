'use server';
import { revalidatePath } from 'next/cache';
import QRCode from 'qrcode';
import { requireAdmin } from './auth';
import { cleanCertificateInput, createCertificate, getCertificateById, setCertificateStatus } from '@/lib/certificates';
import { SITE_URL } from '@/lib/seo';

/* «الشهادات» in the admin: issue a certificate (its code + QR are generated here),
   search, revoke / reactivate, and hand back a printable QR for one certificate. */

export type CertificateActionState = { error?: string; ok?: string; code?: string };

export async function createCertificateAction(_prev: CertificateActionState, form: FormData): Promise<CertificateActionState> {
  await requireAdmin();
  try {
    const input = cleanCertificateInput({
      studentName: form.get('studentName'),
      courseName: form.get('courseName'),
      cohort: form.get('cohort'),
      hours: form.get('hours'),
      trainerName: form.get('trainerName'),
      issuedAt: form.get('issuedAt'),
    });
    const cert = await createCertificate(input);
    revalidatePath('/admin/certificates/');
    return { ok: `صدرت شهادة ${cert.studentName} برقم ${cert.code}`, code: cert.code };
  } catch (e) {
    return { error: (e as Error).message || 'تعذّر إصدار الشهادة.' };
  }
}

export async function setCertificateStatusAction(id: number, status: 'active' | 'revoked'): Promise<{ ok?: boolean; error?: string }> {
  await requireAdmin();
  if (!Number.isInteger(id) || (status !== 'active' && status !== 'revoked')) return { error: 'طلب غير صالح' };
  const done = await setCertificateStatus(id, status);
  if (!done) return { error: 'الشهادة غير موجودة' };
  revalidatePath('/admin/certificates/');
  return { ok: true };
}

/** The printable QR for one certificate: PNG (for Word/Canva) and SVG (for print design),
 *  both encoding the public /verify/<code> address on the site's own domain. */
export async function certificateQrAction(id: number): Promise<{ png?: string; svg?: string; url?: string; code?: string; error?: string }> {
  await requireAdmin();
  if (!Number.isInteger(id)) return { error: 'طلب غير صالح' };
  const cert = await getCertificateById(id);
  if (!cert) return { error: 'الشهادة غير موجودة' };
  const url = `${SITE_URL}/verify/${cert.code}/`;
  const opts = { errorCorrectionLevel: 'M' as const, margin: 2, color: { dark: '#0B0B0F', light: '#FFFFFF' } };
  const [png, svg] = await Promise.all([
    QRCode.toDataURL(url, { ...opts, width: 1024 }),
    QRCode.toString(url, { ...opts, type: 'svg' }),
  ]);
  return { png, svg: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`, url, code: cert.code };
}
