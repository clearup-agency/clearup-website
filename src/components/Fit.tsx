import SectionHead from './SectionHead';

/* «كلير أب لا تناسبك إذا… / وتناسبك إذا…» (from their content file, Nov 8, 2026): two facing columns right before
   the closing «book a call» — it filters out the wrong clients and reassures the right ones. Text from the admin. */
/** `yesFirst` (Dec 12, 2026, the consultation page): «مناسبة لكم» before «ليست مناسبة» */
type Data = { index?: string; eyebrow?: string; title?: string; lead?: string; noTitle?: string; no?: string[]; yesTitle?: string; yes?: string[]; anchor?: string; yesFirst?: boolean };

export default function Fit({ s }: { s: Data }) {
  const no = (s.no ?? []).filter(Boolean);
  const yes = (s.yes ?? []).filter(Boolean);
  if (!no.length && !yes.length) return null;
  const noCol = no.length > 0 && (
    <div className="fit__col fit__col--no" data-reveal>
      {s.noTitle && <h3>{s.noTitle}</h3>}
      <ul>{no.map((x, i) => <li key={i}><span className="fit__ic" aria-hidden="true" />{x}</li>)}</ul>
    </div>
  );
  return (
    <section className="fit section" id="fit">
      <div className="wrap">
        <SectionHead index={s.index} eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
        <div className="fit__cols">
          {!s.yesFirst && noCol}
          {yes.length > 0 && (
            <div className="fit__col fit__col--yes" data-reveal>
              {s.yesTitle && <h3>{s.yesTitle}</h3>}
              <ul>{yes.map((x, i) => <li key={i}><span className="fit__ic" aria-hidden="true">✓</span>{x}</li>)}</ul>
            </div>
          )}
          {s.yesFirst && noCol}
        </div>
      </div>
    </section>
  );
}
