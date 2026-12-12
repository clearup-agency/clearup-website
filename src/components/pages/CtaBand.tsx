import type { Dict } from '@/lib/dict';
import type { Raw } from '@/lib/view';
import { filled } from '@/lib/pages';
import { Arrow } from '../Mark';
import { waWithText } from '@/lib/rules';
import { vh } from '../v3/shared';

const ext = (h: unknown) => (typeof h === 'string' && /^https?:/i.test(h) ? { target: '_blank', rel: 'noopener' } : {});

/** The compact «book a call» that closes every page but Contact (the full form lives on Contact).
 *  Dec 12, 2026: a band can carry its own anchor, so one closing the Contact page (whose form is #book) is not a second #book
 *  (Sections.tsx puts the anchor's marker right before it). */
export default function CtaBand({ s, d }: { s: Raw; d: Dict }) {
  const title: string[] = Array.isArray(s.title) ? s.title.filter(Boolean) : [s.title].filter(Boolean);
  return (
    <section className="band section" id={typeof s.anchor === 'string' && s.anchor ? undefined : 'book'}>
      <div className="wrap">
        <div className="band__card" data-reveal>
          <h2 className="band__t">{title.map((t, i) => <span key={i}>{t}</span>)}</h2>
          {filled(s.lead) && <p className="band__lead">{s.lead}</p>}
          <div className="cta-row">
            {/* Dec 6, 2026: a band can send its button elsewhere (the grant's «قدّم على المنحة») and carry a second link */}
            <a className="btn btn--light btn--lg" href={s.href ? vh(s.href, d.lang) : d.links?.book ?? d.links?.contact ?? '#book'} {...ext(s.href)}>{s.cta}<span className="btn__ic"><Arrow /></span></a>
            {d.site.whatsapp && s.whatsapp && <a className="btn btn--line btn--lg" href={waWithText(d.site.whatsapp, d.lang)} target="_blank" rel="noopener">{s.whatsapp}</a>}
            {s.second?.label && s.second?.href && <a className="btn btn--line btn--lg" href={vh(s.second.href, d.lang)} {...ext(s.second.href)}>{s.second.label}</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
