import { DEPT_COPY, DEPT_COPY_EDITABLE, type Dept, type DeptCopyKey, type L } from '../content/departments.ts';

/* The five «الحلول» department pages read their text from the admin (a `departmentPage` section, anchor = the
   department's address name) and fall back, field by field, to the text bundled in src/content/departments.ts.
   Pure (no server imports): the page, the tests and the content script share it. */
type Raw = Record<string, any>;

const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v : '');
/** a localeString/localeText from the admin; an empty language keeps the bundled text */
const loc = (v: Raw | undefined, d: L): L => ({ ar: str(v?.ar) || d.ar, en: str(v?.en) || d.en });
const blank = (v: Raw | undefined) => !str(v?.ar) && !str(v?.en);

/** the admin's row for this department, or null (no row, or hidden = «use the bundled text») */
export function deptRow(d: Dept, rows: Raw[] | null | undefined): Raw | null {
  return (rows ?? []).find((x) => x && x._type === 'departmentPage' && x.anchor === d.slug && !x.hidden) ?? null;
}

/** all five departments with the admin's text applied */
export const allDepartments = (all: Dept[], rows: Raw[] | null | undefined): Dept[] => all.map((d) => withOverride(d, rows));

export function withOverride(d: Dept, rows: Raw[] | null | undefined): Dept {
  const r = deptRow(d, rows);
  if (!r) return d;
  const list = <T,>(v: unknown, map: (x: Raw) => T, keep: T[]): T[] => (Array.isArray(v) ? v.filter(Boolean).map(map) : keep);
  const out: Dept = {
    ...d,
    updatedAt: /^\d{4}-\d{2}-\d{2}$/.test(str(r.updated)) ? str(r.updated) : d.updatedAt,
    name: loc(r.name, d.name),
    h1: loc(r.h1, d.h1),
    summary: loc(r.summary, d.summary),
    before: loc(r.before, d.before),
    after: loc(r.after, d.after),
    problems: list(r.problems, (x) => loc(x, { ar: '', en: '' }), d.problems).filter((x) => x.ar || x.en),
    steps: list(r.steps, (x) => ({ t: loc(x.t, { ar: '', en: '' }), d: loc(x.d, { ar: '', en: '' }) }), d.steps).filter((x) => x.t.ar || x.t.en),
    programs: list(r.programs, (x) => ({ name: loc(x.name, { ar: '', en: '' }), line: loc(x.line, { ar: '', en: '' }) }), d.programs).filter((x) => x.name.ar || x.name.en),
    faq: list(r.faq, (x) => ({ q: loc(x.q, { ar: '', en: '' }), a: loc(x.a, { ar: '', en: '' }) }), d.faq).filter((x) => x.q.ar || x.q.en),
  };
  // page texts: only the ones changed from the bundled wording are carried (so an untouched row equals the bundled page)
  const t = r.texts && typeof r.texts === 'object' ? (r.texts as Raw) : null;
  if (t) {
    const copy: Partial<Record<DeptCopyKey, L>> = {};
    for (const k of DEPT_COPY_EDITABLE) {
      const v = loc(t[k], DEPT_COPY[k]);
      if (v.ar !== DEPT_COPY[k].ar || v.en !== DEPT_COPY[k].en) copy[k] = v;
    }
    if (Object.keys(copy).length) out.copy = copy;
  }
  const E: L = { ar: '', en: '' };
  if ('stat' in r) {
    const s = r.stat ?? {};
    if (blank(s.value) && blank(s.label) && blank(s.source)) delete out.stat;
    else out.stat = { value: loc(s.value, E), label: loc(s.label, E), source: loc(s.source, E) };
  }
  if ('quote' in r) {
    const q = r.quote ?? {};
    if (blank(q.text) && blank(q.name) && blank(q.role) && blank(q.org)) delete out.quote;
    else out.quote = { text: loc(q.text, E), name: loc(q.name, E), role: loc(q.role, E), org: loc(q.org, E) };
  }
  return out;
}

/** the admin row's content for a bundled department (what the content script writes the first time) */
export function deptRowData(d: Dept, key: (p: string) => string): Raw {
  const LS = (v: L) => ({ _type: 'localeString', ar: v.ar, en: v.en });
  const LT = (v: L) => ({ _type: 'localeText', ar: v.ar, en: v.en });
  const data: Raw = {
    anchor: d.slug,
    updated: d.updatedAt,
    name: LS(d.name), h1: LS(d.h1), summary: LT(d.summary), before: LT(d.before), after: LT(d.after),
    problems: d.problems.map((p) => ({ _key: key('p'), ...LS(p) })),
    steps: d.steps.map((s) => ({ _key: key('s'), _type: 'deptStep', t: LS(s.t), d: LT(s.d) })),
    programs: d.programs.map((p) => ({ _key: key('r'), _type: 'deptProgram', name: LS(p.name), line: LS(p.line) })),
    faq: d.faq.map((f) => ({ _key: key('q'), _type: 'deptFaq', q: LS(f.q), a: LT(f.a) })),
  };
  data.texts = { _type: 'object', ...Object.fromEntries(DEPT_COPY_EDITABLE.map((k) => [k, k === 'fit' || k === 'ctaLead' ? LT(DEPT_COPY[k]) : LS(DEPT_COPY[k])])) };
  if (d.stat) data.stat = { _type: 'object', value: LS(d.stat.value), label: LS(d.stat.label), source: LS(d.stat.source) };
  if (d.quote) data.quote = { _type: 'object', text: LT(d.quote.text), name: LS(d.quote.name), role: LS(d.quote.role), org: LS(d.quote.org) };
  return data;
}
