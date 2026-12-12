/* The stepped forms' submissions («استمارة التقديم» for the grant, the accelerator's form): every labelled
   field is STORED FIRST in the preview's own database table (preview_intake, see src/lib/apply-pg.ts), then
   emailed to the team's inbox through Resend when email is configured. A submission is never kept only in a
   log: it is either durably stored or safely delivered — ideally both.
   - Storage: one row per submission on the preview database (isolated from production), 30-day retention,
     reachable only through the preview's DATABASE_URL. Logs carry the reference id and reason codes only,
     never the applicant's answers.
   - Idempotency: the reference is a deterministic hash of the form and the answers; a repeat — however
     much later, restart or not — is answered OK without a second row or a second email. The reference
     lives only as long as its row (30-day retention), so a genuinely fresh identical application weeks
     later still goes through.
   - Rate limits: counted from the stored rows, so they survive restarts (3/visitor/hour, 6/visitor/day,
     60/site/day — Resend's free tier is 100/day shared with the contact form).
   - Bots: a hidden «fax» honeypot («website» is a real question in the grant form) and a typing-speed check.
   Receiving address: «إيميل استقبال الرسائل» in site settings (published), else env CONTACT_TO.
   Sender: env CONTACT_FROM (an address on a domain verified in Resend), else Resend's test sender.
   Pure code here (validation, the email, the request flow) with the store injected, so it is tested without
   Next.js or a database; the route is src/app/api/apply/route.dyn.ts, the Postgres store is
   src/lib/apply-pg.ts, and the form is src/components/v3/FormSteps.tsx. */

import { isEmail, sendViaResend, DEFAULT_FROM } from './contact';

export type ApplyLang = 'ar' | 'en';
export type ApplyField = { name: string; label: string; value: string };
export type ApplyInput = { form: string; lang: ApplyLang; page?: string; fields: ApplyField[] };

const LIMITS = { fields: 80, name: 60, label: 200, value: 4000, total: 20_000 } as const;
export const RATE = { perHour: 3, perDay: 6, globalPerDay: 60 } as const;

/** The email subject's name for each form (the address's «#apply» anchor), Arabic first. */
export const FORM_TITLES: Record<string, { ar: string; en: string }> = {
  apply: { ar: 'منحة العقل الذكي', en: 'Smart Brain Grant' },
  book: { ar: 'جلسة الاستشارة والتشخيص', en: 'Consultation and diagnosis session' },
};

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max + 1);

export type ApplyChecked = { ok: true; value: ApplyInput } | { ok: false; reason: 'invalid' };

/** The only server-side checks that count: shape, sizes, and at least one answered field. */
export function validateApply(raw: unknown): ApplyChecked {
  const b = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const form = /^[a-z0-9-]{1,40}$/.test(String(b.form ?? '')) ? String(b.form) : 'form';
  const lang: ApplyLang = b.lang === 'en' ? 'en' : 'ar';
  const page = clean(b.page, 200) || undefined;
  if (!Array.isArray(b.fields) || b.fields.length > LIMITS.fields) return { ok: false, reason: 'invalid' };
  let total = 0;
  const fields: ApplyField[] = [];
  for (const f of b.fields as unknown[]) {
    const r = (f && typeof f === 'object' ? f : {}) as Record<string, unknown>;
    const name = clean(r.name, LIMITS.name);
    const label = clean(r.label, LIMITS.label);
    const value = clean(r.value, LIMITS.value).replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n');
    if (!name || !value) continue; // unanswered optional fields are simply left out
    total += value.length;
    fields.push({ name, label: label || name, value });
  }
  if (!fields.length || total > LIMITS.total) return { ok: false, reason: 'invalid' };
  return { ok: true, value: { form, lang, page, fields } };
}

/** The applicant's own contact channels, by the fields' stable names (the grant form: name/phone/email). */
export function applicantOf(fields: ApplyField[]): { name?: string; email?: string; phone?: string } {
  const get = (n: string) => fields.find((f) => f.name === n)?.value.trim() || undefined;
  const email = get('email');
  return { name: get('name'), email: email && isEmail(email) ? email : undefined, phone: get('phone') };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

type Mail = { subject: string; html: string; text: string };

/** The email the team receives: Arabic, right-to-left, every answered field in order. Reply goes to the applicant. */
export function buildApplyEmail(v: ApplyInput, meta: { when?: Date } = {}): Mail {
  const when = meta.when ?? new Date();
  const time = new Intl.DateTimeFormat('ar', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Asia/Hebron' }).format(when);
  const title = (FORM_TITLES[v.form] ?? { ar: v.form, en: v.form })[v.lang === 'en' ? 'en' : 'ar'] || v.form;
  const who = applicantOf(v.fields);
  const subject = `طلب جديد: ${title}`;
  const rows = v.fields.map((f) => `<tr><td style="padding:10px 0;border-bottom:1px solid #eee8f5;color:#6b6280;width:170px;vertical-align:top">${esc(f.label)}</td><td dir="auto" style="padding:10px 0;border-bottom:1px solid #eee8f5;font-weight:600;white-space:pre-line">${esc(f.value)}</td></tr>`).join('\n      ');
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f3f0f8">
<div dir="rtl" style="max-width:640px;margin:0 auto;padding:24px 16px;font-family:Tahoma,'Segoe UI',Arial,sans-serif;color:#1d1530;text-align:right">
  <div style="background:#5B2096;color:#ffffff;border-radius:24px 0 24px 0;padding:24px 28px">
    <div style="font-size:13px;opacity:.8">موقع ClearUp · ${esc(title)}</div>
    <div style="font-size:22px;font-weight:700;margin-top:6px">${esc(subject)}</div>
  </div>
  <div style="background:#ffffff;border-radius:16px;margin-top:12px;padding:8px 28px">
    <table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px">
      ${rows}
    </table>
  </div>
  <p style="font-size:12px;color:#8a8496;line-height:1.7;margin-top:16px">${who.email ? 'اضغط «Reply» بالإيميل ليصل ردك للمتقدم مباشرة. ' : ''}أُرسل من صفحة ${v.lang === 'en' ? 'الإنجليزية' : 'العربية'} للموقع${v.page ? ` (${esc(v.page)})` : ''} · ${esc(time)}</p>
</div></body></html>`;
  const text = [
    `طلب جديد: ${title}`,
    '',
    ...v.fields.map((f) => `${f.label}: ${f.value.replace(/\n/g, ' / ')}`),
    '',
    '—',
    `${who.email ? 'اضغط Reply ليصل ردك للمتقدم مباشرة. ' : ''}من الصفحة ${v.lang === 'en' ? 'الإنجليزية' : 'العربية'} · ${time}`,
  ].join('\n');
  return { subject, html, text };
}

/** One stored submission. payload is the validated application (needed to recover it later); it lives only
 *  in the preview database table, never in logs. */
export type IntakeRecord = { ref: string; form: string; lang: ApplyLang; page?: string; payload: ApplyInput; ipHash: string };

/** Durable storage behind the intake. The real one is Postgres (src/lib/apply-pg.ts); tests use memory. */
export type IntakeStore = {
  /** Store a new submission, enforcing the limits ATOMICALLY (one locked unit: count + insert — concurrent
   *  requests can never both pass). 'dup' = the reference already exists; 'rate' = over a limit, nothing stored. */
  tryInsert(rec: IntakeRecord, limits: { perHour: number; perDay: number; globalPerDay: number }, now: Date): Promise<'new' | 'dup' | 'rate'>;
  /** Was this reference's email already delivered? null = unknown reference. */
  emailedOf(ref: string): Promise<boolean | null>;
  /** Record how the email attempt ended, so a stored-but-unsent application is visible and recoverable. */
  markEmailed(ref: string, ok: boolean, error?: string): Promise<void>;
};

export type ApplyResult =
  | { status: 200; body: { ok: true } }
  | { status: 400; body: { ok: false; reason: 'invalid' } }
  | { status: 429; body: { ok: false; reason: 'rate' } }
  | { status: 503; body: { ok: false; reason: 'store_failed' } }
  | { status: 502; body: { ok: false; reason: 'send_failed' } };

type Fetch = (url: string, init: { method: string; headers: Record<string, string>; body: string; signal?: AbortSignal }) => Promise<{ ok: boolean; status: number; text: () => Promise<string> }>;
type Log = (msg: string, data?: Record<string, unknown>) => void;

/** The deterministic reference for a submission: same form + same answers → same ref, across retries,
 *  minutes and restarts. Unique while its row lives (30-day retention). */
export function applyRef(v: ApplyInput): string {
  return 'cu-' + hash([v.form, JSON.stringify(v.fields)].join('|'));
}

/** The whole request: bot check → validation → limits → STORE → email (when configured) → mark. The store
 *  write comes first so a submission is never lost when the email step is off or failing; logs name the
 *  reference and the reason codes only — never the applicant's answers. */
export async function handleApply(body: unknown, ctx: {
  ip: string; env: Record<string, string | undefined>; contactTo?: string; store?: IntakeStore | null;
  fetchImpl?: Fetch; now?: number; log?: Log;
}): Promise<ApplyResult> {
  const log: Log = ctx.log ?? ((m, d) => console.error('[apply] ' + m, d ? JSON.stringify(d) : ''));
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const now = ctx.now ?? Date.now();
  // bots: a hidden field people never see, or a form sent faster than a person can type → pretend it worked
  const elapsed = Number(b.t);
  if ((typeof b.fax === 'string' && b.fax.trim()) || (Number.isFinite(elapsed) && elapsed >= 0 && elapsed < 1500)) {
    log('dropped (bot check)', { honeypot: !!(typeof b.fax === 'string' && b.fax.trim()), elapsed });
    return { status: 200, body: { ok: true } };
  }
  const c = validateApply(body);
  if (!c.ok) return { status: 400, body: { ok: false, reason: 'invalid' } };
  const v = c.value;
  const ipHash = hash((ctx.env.INTAKE_SALT ?? 'cu-preview') + '|' + ctx.ip);
  const ref = applyRef(v);
  // EMAIL-ONLY mode: no intake database is configured, so there is nothing to store. The application is
  // emailed through Resend and the visitor is told "sent" ONLY when Resend accepted it; any failure (or a
  // missing key/address) is an error the form shows, so the applicant can retry instead of losing it.
  if (!ctx.store) {
    if (!emailOnlyAllow(ipHash, now)) { log('rate limited (email-only)', { ref, form: v.form }); return { status: 429, body: { ok: false, reason: 'rate' } }; }
    const to0 = [ctx.contactTo, ctx.env.CONTACT_TO].map((x) => (x ?? '').trim()).find((x) => isEmail(x));
    const key0 = ctx.env.RESEND_API_KEY?.trim();
    if (!to0 || !key0) { log('email-only: not configured (NOT delivered)', { ref, form: v.form, missing: !key0 ? 'RESEND_API_KEY' : 'receiving address' }); return { status: 503, body: { ok: false, reason: 'store_failed' } }; }
    const m0 = buildApplyEmail(v, { when: new Date(now) });
    const r0 = await sendViaResend({ apiKey: key0, from: ctx.env.CONTACT_FROM?.trim() || DEFAULT_FROM, to: to0, replyTo: applicantOf(v.fields).email, mail: m0, idempotencyKey: ref, fetchImpl: ctx.fetchImpl, baseUrl: ctx.env.RESEND_BASE_URL || undefined });
    if (!r0.ok) { log('email-only: send failed (NOT delivered)', { ref, form: v.form, resendStatus: r0.status }); return { status: 502, body: { ok: false, reason: 'send_failed' } }; }
    log('email-only: delivered', { ref, form: v.form });
    return { status: 200, body: { ok: true } };
  }
  // ONE atomic step: the store checks the limits and inserts together, so concurrent submissions can't slip
  // past each other — 'rate' means over a limit (nothing stored), 'dup' means this exact application exists.
  let ins: 'new' | 'dup' | 'rate';
  try {
    ins = await ctx.store.tryInsert({ ref, form: v.form, lang: v.lang, page: v.page, payload: v, ipHash }, RATE, new Date(now));
  } catch (err) {
    log('STORE FAILED — submission NOT kept', { ref, form: v.form, error: String((err as Error).message ?? err).slice(0, 200) });
    return { status: 503, body: { ok: false, reason: 'store_failed' } };
  }
  if (ins === 'rate') {
    log('rate limited', { ref, form: v.form });
    return { status: 429, body: { ok: false, reason: 'rate' } };
  }
  // a repeat of an application whose email already went out: nothing more to do
  if (ins === 'dup') {
    let emailed: boolean | null = null;
    try { emailed = await ctx.store.emailedOf(ref); } catch { /* unknown — the send below is still safe */ }
    if (emailed === true) {
      log('repeat of a delivered application', { ref, form: v.form });
      return { status: 200, body: { ok: true } };
    }
    // stored earlier but never emailed (email was off or failing) → try to deliver it now; Resend's
    // idempotency key (the same ref) guarantees it can never become two emails
    log('repeat of a stored-but-unsent application — delivering now', { ref, form: v.form });
  }
  // email, when configured — a failure here loses nothing: the row stays stored with emailed=false
  const to = [ctx.contactTo, ctx.env.CONTACT_TO].map((x) => (x ?? '').trim()).find((x) => isEmail(x));
  const key = ctx.env.RESEND_API_KEY?.trim();
  if (!to || !key) {
    log('stored, email not configured (NOT delivered)', { ref, form: v.form, missing: !key ? 'RESEND_API_KEY' : 'receiving address' });
    try { await ctx.store.markEmailed(ref, false, 'not_configured'); } catch { /* the row itself is what matters */ }
    return { status: 200, body: { ok: true } };
  }
  const mail = buildApplyEmail(v, { when: new Date(now) });
  const from = ctx.env.CONTACT_FROM?.trim() || DEFAULT_FROM;
  const r = await sendViaResend({ apiKey: key, from, to, replyTo: applicantOf(v.fields).email, mail, idempotencyKey: ref, fetchImpl: ctx.fetchImpl, baseUrl: ctx.env.RESEND_BASE_URL || undefined });
  try { await ctx.store.markEmailed(ref, r.ok, r.ok ? undefined : 'resend ' + r.status); } catch { /* logged below */ }
  if (!r.ok) log('stored, email failed (NOT delivered)', { ref, form: v.form, resendStatus: r.status });
  else log('stored and delivered', { ref, form: v.form });
  return { status: 200, body: { ok: true } };
}

/* Best-effort limit for email-only mode (no database to count in): per server instance, 3 per visitor per hour. */
const emailOnlyHits = new Map<string, number[]>();
function emailOnlyAllow(ipHash: string, now: number): boolean {
  const recent = (emailOnlyHits.get(ipHash) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= RATE.perHour) { emailOnlyHits.set(ipHash, recent); return false; }
  recent.push(now); emailOnlyHits.set(ipHash, recent);
  if (emailOnlyHits.size > 5000) emailOnlyHits.clear();
  return true;
}

function hash(s: string): string {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619); h2 = Math.imul(h2 + c, 2246822519); }
  return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16);
}
