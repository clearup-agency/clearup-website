'use client';
import { useActionState, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  certificateQrAction,
  createCertificateAction,
  setCertificateStatusAction,
  type CertificateActionState,
} from '../certificate-actions';
import { IcDownload, IcPlus } from './icons';

export type CertificateRow = {
  id: number; code: string; studentName: string; courseName: string;
  cohort: string | null; hours: number | null; trainerName: string | null;
  issuedAt: string; status: 'active' | 'revoked';
};

type Qr = { png: string; svg: string; url: string; code: string; studentName: string };

/* «الشهادات»: issue a certificate, then download its QR to print on it.
   The QR opens /verify/<code> — the public page that proves the certificate is real. */
export default function CertificatesManager({ certificates, query }: { certificates: CertificateRow[]; query: string }) {
  const router = useRouter();
  const [state, formAction, creating] = useActionState<CertificateActionState, FormData>(createCertificateAction, {});
  const [qr, setQr] = useState<Qr | null>(null);
  const [error, setError] = useState('');
  const [busy, start] = useTransition();
  const today = new Date().toISOString().slice(0, 10);

  const showQr = (c: CertificateRow) => start(async () => {
    setError('');
    const r = await certificateQrAction(c.id);
    if (r.error || !r.png || !r.svg || !r.url || !r.code) { setError(r.error || 'تعذّر توليد رمز QR.'); return; }
    setQr({ png: r.png, svg: r.svg, url: r.url, code: r.code, studentName: c.studentName });
  });
  const toggle = (c: CertificateRow) => start(async () => {
    setError('');
    const r = await setCertificateStatusAction(c.id, c.status === 'active' ? 'revoked' : 'active');
    if (r.error) setError(r.error);
    router.refresh();
  });

  return (
    <main className="page">
      <div className="ph">
        <div>
          <h1>الشهادات</h1>
          <p>كل شهادة لها رقم ورمز QR يفتح صفحة التحقق العامة. اطبع الرمز على الشهادة بجانب رقمها.</p>
        </div>
      </div>

      <form action={formAction} className="card cert-form">
        <h2><IcPlus /> إصدار شهادة جديدة</h2>
        <div className="grid2">
          <div className="fld">
            <label htmlFor="cert-student">اسم الطالب *</label>
            <input id="cert-student" name="studentName" className="inp" required maxLength={120} placeholder="كما سيظهر على الشهادة وصفحة التحقق" />
          </div>
          <div className="fld">
            <label htmlFor="cert-course">اسم الدورة *</label>
            <input id="cert-course" name="courseName" className="inp" required maxLength={160} placeholder="مثال: الذكاء الاصطناعي التطبيقي للمؤسسات" />
          </div>
          <div className="fld">
            <label htmlFor="cert-cohort">الدفعة</label>
            <input id="cert-cohort" name="cohort" className="inp" maxLength={60} placeholder="مثال: الدفعة الثالثة" />
          </div>
          <div className="fld">
            <label htmlFor="cert-hours">عدد الساعات</label>
            <input id="cert-hours" name="hours" className="inp" type="number" min={1} max={10000} inputMode="numeric" placeholder="30" />
          </div>
          <div className="fld">
            <label htmlFor="cert-trainer">المدرب</label>
            <input id="cert-trainer" name="trainerName" className="inp" maxLength={120} placeholder="مثال: م. محمد سالم" />
          </div>
          <div className="fld">
            <label htmlFor="cert-issued">تاريخ الإصدار *</label>
            <input id="cert-issued" name="issuedAt" className="inp" type="date" required defaultValue={today} />
          </div>
        </div>
        {state.error && <p className="cert-msg cert-msg--bad" role="alert">{state.error}</p>}
        {state.ok && <p className="cert-msg cert-msg--ok" role="status">{state.ok} — نزّل رمز QR من القائمة تحت واطبعه على الشهادة.</p>}
        <button type="submit" className="btn" disabled={creating}>{creating ? 'جارٍ الإصدار...' : 'إصدار الشهادة وتوليد الرقم'}</button>
      </form>

      <form method="get" className="card cert-search" role="search">
        <div className="fld">
          <label htmlFor="cert-q">بحث بالاسم أو الرقم</label>
          <div className="cert-search__row">
            <input id="cert-q" name="q" className="inp" defaultValue={query} placeholder="مثال: رنا أو CLR-2026" />
            <button type="submit" className="btn btn--soft">بحث</button>
            {query && <Link className="btn btn--ghost" href="/admin/certificates/">الكل</Link>}
          </div>
        </div>
      </form>

      {error && <p className="cert-msg cert-msg--bad" role="alert">{error}</p>}
      {certificates.length === 0 ? (
        <div className="hint">{query ? 'لا شهادات مطابقة لهذا البحث.' : 'لا شهادات بعد. اصدر أول شهادة من النموذج فوق.'}</div>
      ) : (
        <ul className="list">
          {certificates.map((c) => (
            <li key={c.id} className={'row cert-row' + (c.status === 'revoked' ? ' is-hidden' : '')}>
              <div className="row__main">
                <span className="row__title">{c.studentName}</span>
                <span className="row__type">
                  <span>{c.courseName}</span>
                  {c.cohort && <span>· {c.cohort}</span>}
                  <span dir="ltr">{c.code}</span>
                  <span>· {c.issuedAt}</span>
                  {c.status === 'revoked' && <span className="tag tag--off">ملغاة</span>}
                </span>
              </div>
              <div className="row__acts">
                <a className="btn btn--ghost" href={`/verify/${c.code}/`} target="_blank" rel="noopener">صفحة التحقق</a>
                <button type="button" className="btn btn--soft" disabled={busy} onClick={() => showQr(c)}>رمز QR</button>
                <button type="button" className={'btn ' + (c.status === 'active' ? 'btn--ghost' : 'btn--soft')} disabled={busy} onClick={() => toggle(c)}>
                  {c.status === 'active' ? 'إلغاء' : 'إعادة تفعيل'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {qr && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={`رمز QR لشهادة ${qr.studentName}`}>
          <div className="modal__box cert-qr">
            <h2>رمز QR — {qr.studentName}</h2>
            <p>اطبعه على الشهادة بجانب الرقم <b dir="ltr">{qr.code}</b>. مسحه يفتح <span dir="ltr">{qr.url}</span></p>
            <img src={qr.png} alt={`رمز QR لصفحة التحقق من شهادة ${qr.studentName}`} width={260} height={260} />
            <div className="modal__acts">
              <a className="btn" href={qr.png} download={`clearup-qr-${qr.code}.png`}><IcDownload /> تنزيل PNG</a>
              <a className="btn btn--soft" href={qr.svg} download={`clearup-qr-${qr.code}.svg`}><IcDownload /> تنزيل SVG</a>
              <button type="button" className="btn btn--ghost" onClick={() => setQr(null)}>إغلاق</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
