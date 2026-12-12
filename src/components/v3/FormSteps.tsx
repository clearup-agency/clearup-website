'use client';
import { useEffect, useRef, useState } from 'react';
import { Arrow } from '../Mark';
import { Ph } from './Blocks';
import { track } from '../Analytics';
import Kicker from './Kicker';
import Honeypot from '../Honeypot';

/* The site's ONE form for the value-proposition pages (Mohamed, Nov 23, 2026: «بدنا نوحد الفورم… شغل كومبوننت»):
   the diagnosis session booking and the accelerator application are the same component, the same look, only
   their fields differ. Short steps instead of one long form: a progress line, a few fields per step, «التالي»
   checks the step's required fields. Beside it, what the visitor gets (and who it is for).
   The last step really sends (Nov 29, 2026): every labelled field goes to /api/apply, which emails it to the
   team's inbox through Resend (src/lib/apply.ts) with a honeypot, a typing-speed check and rate limits. A send
   that can't go through keeps the answers on the page and shows the error line.
   `prefill`: a query parameter (?focus=المالية from «حوّل هذا القسم») pre-selects the matching option. */

/** `scale` (Dec 12, 2026, the consultation session's form): a 1–5 rating per row; `options` are the rows, `low`/`high`
 *  describe 1 and 5. Each row is its own radio group (`name.0`, `name.1` …); it is sent as one answer, a line per row. */
type Field = { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'select' | 'radio' | 'checks' | 'textarea' | 'scale'; options?: string[]; required?: boolean; prefill?: string; half?: boolean; low?: string; high?: string };
const SCALE = [1, 2, 3, 4, 5];
type Step = { t: string; fields: Field[]; gate?: boolean };
type Data = {
  anchor?: string; kicker?: string; title?: string; lead?: string; heading?: 'h1' | 'h2';
  /** a short line under the lead («النجمة (*) تعني أن السؤال إلزامي») */
  note?: string;
  aside?: { t?: string; items?: string[]; fit?: string; fitTitle?: string };
  steps?: Step[]; labels?: { next?: string; back?: string; step?: string; of?: string; required?: string; sending?: string };
  submit?: string; success?: string; successLink?: { label?: string; href?: string }; previewNote?: string;
  /** the send-failed line (a default per language exists); `labels.sending` is the button while sending */
  errorText?: string;
  /** a «شروط» step (gate): «لا» (a choice field's second option) ends the form with this message (Nov 29, 2026: the grant) */
  gateFail?: string; gateLink?: { label?: string; href?: string };
};

export default function FormSteps({ s, lang }: { s: Data; lang: 'ar' | 'en' }) {
  const steps = (s.steps ?? []).filter((x) => x && x.fields?.length);
  const [at, setAt] = useState(0);
  const [sent, setSent] = useState(false);
  const [gated, setGated] = useState(false);
  const [err, setErr] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);
  const form = useRef<HTMLFormElement>(null);
  const lb = s.labels ?? {};
  const H = s.heading === 'h1' ? 'h1' : 'h2';

  // pre-select from the address (?focus=…: «حوّل هذا القسم», a sector page). A value that is not one of the field's
  // choices (a department, a sector) is added to them as an extra, already chosen, choice
  const [extra, setExtra] = useState<Record<string, string>>({});
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const add: Record<string, string> = {};
    for (const st of steps) for (const f of st.fields) {
      const v = f.prefill ? q.get(f.prefill) : null;
      if (v && !(f.options ?? []).includes(v)) add[f.name] = v;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the address once, after hydration
    if (Object.keys(add).length) setExtra(add);
  }, [steps]);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    for (const st of steps) for (const f of st.fields) {
      const v = f.prefill ? q.get(f.prefill) : null;
      if (!v || !form.current) continue;
      const el = form.current.querySelector<HTMLInputElement>(`[name="${f.name}"][value="${CSS.escape(v)}"]`);
      if (el) el.checked = true;
    }
  }, [steps, extra]);

  const stepOk = () => {
    const root = form.current?.querySelector<HTMLElement>(`[data-step="${at}"]`);
    if (!root) return true;
    for (const f of steps[at].fields) {
      if (!f.required) continue;
      if (f.type === 'scale') {
        // every row needs its own rating
        if ((f.options ?? []).some((_, i) => !root.querySelector(`[name="${f.name}.${i}"]:checked`))) return false;
        continue;
      }
      const els = Array.from(root.querySelectorAll<HTMLInputElement>(`[name="${f.name}"]`));
      const ok = els.some((e) => (e.type === 'radio' || e.type === 'checkbox' ? e.checked : !!e.value.trim()));
      if (!ok) return false;
    }
    return true;
  };
  const next = () => {
    if (!stepOk()) { setErr(true); return; }
    setErr(false);
    // a yes/no conditions step: any «لا» (the second option of a choice field) means the organization doesn't qualify
    if (steps[at].gate) {
      const root = form.current?.querySelector<HTMLElement>(`[data-step="${at}"]`);
      const no = steps[at].fields.some((f) => (f.type === 'radio' || f.type === 'select') && f.options?.[1] != null
        && Array.from(root?.querySelectorAll<HTMLInputElement | HTMLSelectElement>(`[name="${f.name}"]`) ?? [])
          .some((e) => (e instanceof HTMLInputElement ? e.checked : true) && e.value === f.options![1]));
      if (no) { setGated(true); return; }
    }
    if (at + 1 < steps.length) { setAt(at + 1); return; }
    void submit();
  };

  // the last step: send every answered field, with its label, to the team's inbox (see src/lib/apply.ts)
  const submit = async () => {
    if (sending || !form.current) return;
    setSending(true); setFailed(false);
    const fd = new FormData(form.current);
    const fields: { name: string; label: string; value: string }[] = [];
    for (const st of steps) for (const f of st.fields) {
      if (f.type === 'scale') {
        const rows = (f.options ?? []).map((o, i) => { const v = fd.get(`${f.name}.${i}`); return v ? `${o}: ${v}/5` : ''; }).filter(Boolean);
        if (rows.length) fields.push({ name: f.name, label: f.label, value: rows.join('\n') });
      } else if (f.type === 'checks') {
        const vs = fd.getAll(f.name).map(String).filter(Boolean);
        if (vs.length) fields.push({ name: f.name, label: f.label, value: vs.join(lang === 'ar' ? '، ' : ', ') });
      } else {
        const v = String(fd.get(f.name) ?? '').trim();
        if (v) fields.push({ name: f.name, label: f.label, value: v });
      }
    }
    try {
      const r = await fetch('/api/apply/', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ form: s.anchor || 'form', lang, page: location.pathname, t: opened.current ? Date.now() - opened.current : 0, fax: String(fd.get('fax') ?? ''), fields }),
      });
      const j = (await r.json().catch(() => null)) as { ok?: boolean } | null;
      if (r.ok && j?.ok) { setSent(true); track('generate_lead', { method: 'steps_form', form: s.anchor || 'form' }); return; }
      setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="vfs section" id={s.anchor || 'book'}>
      <div className="wrap vfs__grid">
        <div className="vfs__side">
          {s.kicker && <Kicker><Ph t={s.kicker} /></Kicker>}
          <H className="vfs__t"><Ph t={s.title} /></H>
          {s.lead && <p className="vfs__lead"><Ph t={s.lead} /></p>}
          {s.note && <p className="vfs__req-note">{s.note}</p>}
          {s.aside?.items?.length ? (
            <div className="vfs__aside">
              {s.aside.t && <h3>{s.aside.t}</h3>}
              <ul>{s.aside.items.map((x, i) => <li key={i}><span aria-hidden="true">✓</span><p><Ph t={x} /></p></li>)}</ul>
              {s.aside.fit && <div className="vfs__fit">{s.aside.fitTitle && <h4>{s.aside.fitTitle}</h4>}<p>{s.aside.fit}</p></div>}
            </div>
          ) : null}
        </div>
        <div className="vfs__card">
          {/* the «لا» message sits over the form, which stays mounted (hidden) so «رجوع» keeps the answers */}
          {gated && !sent && (
            <div className="vfs__ok vfs__ok--gate" role="status">
              <p>{s.gateFail}</p>
              {s.gateLink?.label && <a className="link link--light" href={s.gateLink.href ? (s.gateLink.href.startsWith('/') ? `/${lang}${s.gateLink.href}` : s.gateLink.href) : '#'}>{s.gateLink.label}<Arrow /></a>}
              <button type="button" className="vfs__back" onClick={() => setGated(false)}>{lb.back}</button>
            </div>
          )}
          {sent ? (
            <div className="vfs__ok" role="status">
              <span className="vfs__tick" aria-hidden="true">✓</span>
              <p>{s.success}</p>
              {s.successLink?.label && <a className="link link--light" href={s.successLink.href ? `/${lang}${s.successLink.href}` : '#'}>{s.successLink.label}<Arrow /></a>}
            </div>
          ) : (
            <form ref={form} onSubmit={(e) => { e.preventDefault(); next(); }} noValidate style={gated ? { display: 'none' } : undefined}>
              <div className="vfs__prog">
                <p>{lb.step} {at + 1} {lb.of} {steps.length} · <b>{steps[at]?.t}</b></p>
                <ol aria-hidden="true">{steps.map((_, i) => <li key={i} className={i <= at ? 'is-on' : ''} />)}</ol>
              </div>
              {steps.map((st, i) => (
                <div key={i} data-step={i} className="vfs__step" hidden={i !== at}>
                  {st.fields.map((f) => {
                    const t = f.type ?? 'text';
                    const req = f.required ? <i aria-hidden="true">*</i> : null;
                    if (t === 'scale') {
                      return (
                        <fieldset key={f.name} className="vfs__f vfs__scale">
                          <legend>{f.label}{req}</legend>
                          {(f.options ?? []).map((o, r) => (
                            <div key={r} className="vfs__srow" role="radiogroup" aria-label={o}>
                              <span className="vfs__sname">{o}</span>
                              <span className="vfs__svals">
                                {SCALE.map((v) => (
                                  <label key={v} className="vfs__sval"><input type="radio" name={`${f.name}.${r}`} value={v} aria-label={`${o}: ${v}`} /><span className="num">{v}</span></label>
                                ))}
                              </span>
                            </div>
                          ))}
                          {(f.low || f.high) && <p className="vfs__shint"><span>{f.low}</span><span>{f.high}</span></p>}
                        </fieldset>
                      );
                    }
                    if (t === 'radio' || t === 'checks') {
                      return (
                        <fieldset key={f.name} className="vfs__f">
                          <legend>{f.label}{req}</legend>
                          <div className="vfs__opts">
                            {[...(f.options ?? []), ...(extra[f.name] ? [extra[f.name]] : [])].map((o) => (
                              <label key={o} className="vfs__chip"><input type={t === 'radio' ? 'radio' : 'checkbox'} name={f.name} value={o} /><span>{o}</span></label>
                            ))}
                          </div>
                        </fieldset>
                      );
                    }
                    return (
                      <label key={f.name} className={'vfs__f' + (f.half ? ' vfs__f--half' : '')}>
                        <span>{f.label}{req}</span>
                        {t === 'textarea' ? <textarea name={f.name} rows={3} />
                          : t === 'select' ? <select name={f.name} defaultValue=""><option value="" disabled>—</option>{(f.options ?? []).map((o) => <option key={o}>{o}</option>)}</select>
                          : <input name={f.name} type={t} dir={t === 'email' || t === 'tel' ? 'ltr' : undefined} />}
                      </label>
                    );
                  })}
                </div>
              ))}
              {err && <p className="vfs__err" role="alert">{lb.required}</p>}
              {failed && <p className="vfs__err" role="alert">{s.errorText || (lang === 'ar' ? 'تعذّر إرسال الطلب الآن. تحقق من الاتصال وجرّب مرة ثانية — إجاباتك ما زالت محفوظة في الصفحة.' : 'We couldn’t send the application right now. Check the connection and try again — your answers are still on the page.')}</p>}
              <div className="vfs__nav">
                <button type="submit" className="btn btn--light btn--lg" disabled={sending}>{sending ? (lb.sending || (lang === 'ar' ? 'جاري الإرسال…' : 'Sending…')) : at + 1 < steps.length ? lb.next : s.submit}<span className="btn__ic"><Arrow /></span></button>
                {at > 0 && <button type="button" className="vfs__back" onClick={() => { setErr(false); setAt(at - 1); }}>{lb.back}</button>}
              </div>
              {/* bots only: people never see this field (the grant form asks for a real «website», so the trap is «fax») */}
              <Honeypot name="fax" />
              {s.previewNote && <p className="vfs__note">{s.previewNote}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
