import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { Arrow, MarkMono } from '@/components/Mark';
import type { Dict } from '@/lib/dict';
import type { Lang } from '@/content';
import type { Certificate } from '@/lib/certificates';
import { CopyCode, VerifyForm } from './VerifyClient';

/* /verify — the page a certificate's QR opens. Same shell as the rest of the site (Nav + Footer),
   a status band, then the certificate card (or the «not found» card with a code field). */

const MONTHS: Record<Lang, string[]> = {
  ar: ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
/** 2026-12-21 → «21 كانون الأول 2026» / "21 December 2026" */
export function issuedLabel(iso: string, lang: Lang = 'ar'): string {
  const [y, m, d] = iso.split('-').map(Number);
  return MONTHS[lang][m - 1] ? `${d} ${MONTHS[lang][m - 1]} ${y}` : iso;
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
          <p className="vf-trust">{d.verify.trust}</p>
        </div>
      </main>
      <Footer d={d} />
    </>
  );
}

export function CertificateView({ d, lang, cert, siteHost }: { d: Dict; lang: Lang; cert: Certificate; siteHost: string }) {
  const v = d.verify;
  const facts = [
    { label: v.issued, value: issuedLabel(cert.issuedAt, lang) },
    ...(cert.hours ? [{ label: v.hoursLabel, value: v.hours.replace('{n}', String(cert.hours)) }] : []),
    ...(cert.trainerName ? [{ label: v.trainer, value: cert.trainerName }] : []),
  ];
  return (
    <Shell d={d} band={{ tone: 'ok', icon: <Check />, title: v.validTitle, pill: v.verifiedPill }}>
      <article className="vf-card">
        <span className="vf-card__mark" aria-hidden="true"><MarkMono size={190} id="vf-mark-cut" /></span>
        <p className="vf-badge"><Check /> {v.badge}</p>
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
            <span className="vf-row__label">{v.certNo}</span>
            <span className="vf-code" dir="ltr"><b>{cert.code}</b><CopyCode code={cert.code} copy={v.copy} copied={v.copied} /></span>
          </div>
          <div className="vf-row">
            <span className="vf-row__label">{v.verifyLink}</span>
            <span className="vf-link" dir="ltr">{siteHost}/verify/{cert.code}</span>
          </div>
        </div>
      </article>
      <div className="vf-acts">
        <Link className="btn vf-acts__main" href={`/${lang}/`}>{v.visit}<span className="btn__ic"><Arrow /></span></Link>
        <Link className="vf-acts__alt" href={lang === 'en' ? '/en/verify/' : '/verify/'}><span className="vf-acts__ic"><Search /></span>{v.another}</Link>
      </div>
    </Shell>
  );
}

function CodeCard({ d, lang, entered, text }: { d: Dict; lang: Lang; entered: string; text: string }) {
  const v = d.verify;
  return (
    <section className="vf-card vf-card--miss">
      <h1 className="vf-miss__t">{v.heading}</h1>
      <p className="vf-miss__p">{text}</p>
      <VerifyForm initial={entered} lang={lang} label={v.codeLabel} submit={v.submit} badCode={v.badCode} />
      <p className="vf-miss__help">{v.helpQ} <Link href={`/${lang}/contact/`}>{v.contact}</Link></p>
    </section>
  );
}

/** Neutral entry state: just the code field, no error shown before anything is tried. */
export function CertificateIdle({ d, lang }: { d: Dict; lang: Lang }) {
  const v = d.verify;
  return (
    <Shell d={d} band={{ tone: 'miss', icon: <Search />, title: v.idleTitle, pill: v.idlePill }}>
      <CodeCard d={d} lang={lang} entered="" text={v.idleText} />
    </Shell>
  );
}

/** Only after a code was actually tried and no such certificate exists. */
export function CertificateNotFound({ d, lang, entered }: { d: Dict; lang: Lang; entered: string }) {
  const v = d.verify;
  return (
    <Shell d={d} band={{ tone: 'miss', icon: <Search />, title: v.notFoundTitle, pill: v.checkCodePill }}>
      <CodeCard d={d} lang={lang} entered={entered} text={v.notFoundText} />
    </Shell>
  );
}

/** A technical failure (database unreachable / rate limited) — never dressed as «not found». */
export function CertificateError({ d, lang, entered }: { d: Dict; lang: Lang; entered: string }) {
  const v = d.verify;
  return (
    <Shell d={d} band={{ tone: 'miss', icon: <Clock />, title: v.errorTitle, pill: v.errorPill }}>
      <CodeCard d={d} lang={lang} entered={entered} text={v.errorText} />
    </Shell>
  );
}

/** While the certificate is being looked up: the same band and card, as a skeleton. */
export function CertificateLoading({ d }: { d: Dict }) {
  const v = d.verify;
  return (
    <Shell d={d} band={{ tone: 'wait', icon: <Clock />, title: v.loadingTitle, pill: v.loadingPill }}>
      <div className="vf-card vf-skel" role="status" aria-label={v.loadingLabel}>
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
