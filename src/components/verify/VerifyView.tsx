import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { Arrow, MarkMono } from '@/components/Mark';
import type { Dict } from '@/lib/dict';
import type { Certificate } from '@/lib/certificates';
import { CopyCode, VerifyForm } from './VerifyClient';

/* /verify — the page a certificate's QR opens. Same shell as the rest of the site (Nav + Footer),
   a status band, then the certificate card (or the «not found» card with a code field). */

const MONTHS = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];
/** 2026-12-21 → «21 كانون الأول 2026» */
export function issuedLabel(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return MONTHS[m - 1] ? `${d} ${MONTHS[m - 1]} ${y}` : iso;
}

const Check = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12.5 9.5 18 20 6.5" />
  </svg>
);
const Search = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" />
  </svg>
);
const Clock = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" />
  </svg>
);

type Band = { tone: 'ok' | 'miss' | 'wait'; icon: React.ReactNode; title: string; pill: string };
function Shell({ d, band, children }: { d: Dict; band: Band; children: React.ReactNode }) {
  return (
    <>
      <Nav d={d} />
      <main className="vf">
        <div className={`vf-band vf-band--${band.tone}`}>
          <div className="wrap vf-band__in">
            <span className="vf-band__ic">{band.icon}</span>
            <p className="vf-band__t">{band.title}</p>
            <span className="vf-band__pill">{band.pill}</span>
          </div>
        </div>
        <div className="wrap vf__in">
          {children}
          <p className="vf-trust">هذه الصفحة هي المرجع الرسمي للتحقق من شهادات ClearUp. أي شهادة لا تظهر هنا ليست معتمدة.</p>
        </div>
      </main>
      <Footer d={d} />
    </>
  );
}

export function CertificateView({ d, cert, siteHost }: { d: Dict; cert: Certificate; siteHost: string }) {
  const facts = [
    { label: 'تاريخ الإصدار', value: issuedLabel(cert.issuedAt) },
    ...(cert.hours ? [{ label: 'عدد الساعات', value: `${cert.hours} ساعة تدريبية` }] : []),
    ...(cert.trainerName ? [{ label: 'المدرب', value: cert.trainerName }] : []),
  ];
  return (
    <Shell d={d} band={{ tone: 'ok', icon: <Check />, title: 'شهادة صحيحة ومعتمدة من ClearUp', pill: 'موثّقة •' }}>
      <article className="vf-card">
        <span className="vf-card__mark" aria-hidden="true"><MarkMono size={190} id="vf-mark-cut" /></span>
        <p className="vf-badge"><Check /> شهادة إتمام تدريب</p>
        <h1 className="vf-name">{cert.studentName}</h1>
        <p className="vf-course">{cert.courseName}</p>
        {cert.cohort && <p className="vf-cohort">{cert.cohort}</p>}
        <dl className="vf-facts">
          {facts.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
        <div className="vf-rows">
          <div className="vf-row">
            <span className="vf-row__label">رقم الشهادة</span>
            <span className="vf-code" dir="ltr"><b>{cert.code}</b><CopyCode code={cert.code} /></span>
          </div>
          <div className="vf-row">
            <span className="vf-row__label">رابط التحقق</span>
            <span className="vf-link" dir="ltr">{siteHost}/verify/{cert.code}</span>
          </div>
        </div>
      </article>
      <div className="vf-acts">
        <Link className="btn vf-acts__main" href="/ar/">زيارة موقع ClearUp<span className="btn__ic"><Arrow /></span></Link>
        <Link className="vf-acts__alt" href="/verify/"><span className="vf-acts__ic"><Search /></span>التحقق من شهادة أخرى</Link>
      </div>
    </Shell>
  );
}

export function CertificateNotFound({ d, entered }: { d: Dict; entered: string }) {
  return (
    <Shell d={d} band={{ tone: 'miss', icon: <Search />, title: 'لم نجد شهادة بهذا الرقم', pill: 'تحقّق من الكود' }}>
      <section className="vf-card vf-card--miss">
        <h1 className="vf-miss__t">تحقّق من رقم الشهادة</h1>
        <p className="vf-miss__p">الكود مطبوع أسفل الشهادة بجانب رمز QR. أدخله كما هو مرة أخرى، أو امسح الرمز مباشرة من الشهادة.</p>
        <VerifyForm initial={entered} />
        <p className="vf-miss__help">ما زال الكود لا يعمل؟ <Link href="/ar/contact/">تواصل معنا</Link></p>
      </section>
    </Shell>
  );
}

/** While the certificate is being looked up: the same band and card, as a skeleton. */
export function CertificateLoading({ d }: { d: Dict }) {
  return (
    <Shell d={d} band={{ tone: 'wait', icon: <Clock />, title: 'جارٍ التحقق من الشهادة...', pill: 'يرجى الانتظار •' }}>
      <div className="vf-card vf-skel" role="status" aria-label="جارٍ التحقق من الشهادة">
        <span className="vf-skel__bar vf-skel__bar--badge" />
        <span className="vf-skel__bar vf-skel__bar--name" />
        <span className="vf-skel__bar vf-skel__bar--course" />
        <span className="vf-skel__line" />
        <span className="vf-skel__facts"><i /><i /><i /></span>
        <span className="vf-skel__line" />
        <span className="vf-skel__bar vf-skel__bar--code" />
      </div>
    </Shell>
  );
}
