import Link from 'next/link';
import { NF_DEFAULT, type NfTexts } from '@/lib/notfound';

/** The 404 page, in the site's style, in Arabic and English (whichever language the visitor came from). */
export default function NotFoundView({ first = 'ar', t = NF_DEFAULT }: { first?: 'ar' | 'en'; t?: NfTexts }) {
  const ar = (
    <div className="nf__block" lang="ar" dir="rtl" key="ar">
      {first === 'ar' ? <h1>{t.title.ar}</h1> : <h2>{t.title.ar}</h2>}
      <p>{t.body.ar}</p>
      <p className="nf__links">
        <Link className="btn" href="/ar/">{t.home.ar}</Link>
        <Link className="btn btn--ghost" href="/ar/work/">{t.work.ar}</Link>
        <Link className="btn btn--ghost" href="/ar/contact/">{t.book.ar}</Link>
      </p>
    </div>
  );
  const en = (
    <div className="nf__block nf__block--en" lang="en" dir="ltr" key="en">
      {first === 'en' ? <h1>{t.title.en}</h1> : <h2>{t.title.en}</h2>}
      <p>{t.body.en}</p>
      <p className="nf__links">
        <Link className="btn" href="/en/">{t.home.en}</Link>
        <Link className="btn btn--ghost" href="/en/work/">{t.work.en}</Link>
        <Link className="btn btn--ghost" href="/en/contact/">{t.book.en}</Link>
      </p>
    </div>
  );
  return (
    <main className="nf">
      <title>{first === 'en' ? '404 — Page not found · Clear Up' : '404 — الصفحة غير موجودة · Clear Up'}</title>
      <div className="nf__card">
        <a className="nf__brand brand" href={'/' + first + '/'} aria-label="Clear Up"><img className="logo-full" src="/brand/clearup-logo.svg" alt="Clear Up" width={237} height={40} /></a>
        <p className="nf__code" aria-hidden="true">404</p>
        {first === 'ar' ? [ar, en] : [en, ar]}
      </div>
    </main>
  );
}
