// src/lib/contact.ts
var LIMITS = { name: 100, phone: 30, email: 200, company: 120, message: 2e3 };
var DEFAULT_FROM = "ClearUp Website <onboarding@resend.dev>";
var EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
var isEmail = (s) => EMAIL.test(s) && s.length <= LIMITS.email;
async function sendViaResend(o) {
  const f = o.fetchImpl ?? fetch;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), o.timeoutMs ?? 1e4);
  try {
    const r = await f(`${o.baseUrl ?? "https://api.resend.com"}/emails`, {
      method: "POST",
      signal: ctl.signal,
      headers: {
        authorization: `Bearer ${o.apiKey}`,
        "content-type": "application/json",
        ...o.idempotencyKey ? { "idempotency-key": o.idempotencyKey } : {}
      },
      body: JSON.stringify({ from: o.from, to: [o.to], ...o.replyTo ? { reply_to: o.replyTo } : {}, subject: o.mail.subject, html: o.mail.html, text: o.mail.text })
    });
    const body = await r.text().catch(() => "");
    if (!r.ok) return { ok: false, status: r.status, error: body.slice(0, 500) };
    let id;
    try {
      id = JSON.parse(body)?.id;
    } catch {
    }
    return { ok: true, id };
  } catch (err) {
    return { ok: false, status: 0, error: err.name === "AbortError" ? "timeout" : String(err.message ?? err).slice(0, 300) };
  } finally {
    clearTimeout(timer);
  }
}

// src/lib/apply.ts
var LIMITS2 = { fields: 80, name: 60, label: 200, value: 4e3, total: 2e4 };
var RATE = { perHour: 3, perDay: 6, globalPerDay: 60 };
var FORM_TITLES = {
  apply: { ar: "\u0645\u0646\u062D\u0629 \u0627\u0644\u0639\u0642\u0644 \u0627\u0644\u0630\u0643\u064A", en: "Smart Brain Grant" },
  book: { ar: "\u062D\u062C\u0632 \u062C\u0644\u0633\u0629 \u0627\u0644\u062A\u0634\u062E\u064A\u0635", en: "Diagnosis session booking" }
};
var clean = (v, max) => (typeof v === "string" ? v : "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max + 1);
function validateApply(raw) {
  const b = raw && typeof raw === "object" ? raw : {};
  const form = /^[a-z0-9-]{1,40}$/.test(String(b.form ?? "")) ? String(b.form) : "form";
  const lang = b.lang === "en" ? "en" : "ar";
  const page = clean(b.page, 200) || void 0;
  if (!Array.isArray(b.fields) || b.fields.length > LIMITS2.fields) return { ok: false, reason: "invalid" };
  let total = 0;
  const fields = [];
  for (const f of b.fields) {
    const r = f && typeof f === "object" ? f : {};
    const name = clean(r.name, LIMITS2.name);
    const label = clean(r.label, LIMITS2.label);
    const value = clean(r.value, LIMITS2.value).replace(/\r\n?/g, "\n").replace(/\n{4,}/g, "\n\n\n");
    if (!name || !value) continue;
    total += value.length;
    fields.push({ name, label: label || name, value });
  }
  if (!fields.length || total > LIMITS2.total) return { ok: false, reason: "invalid" };
  return { ok: true, value: { form, lang, page, fields } };
}
function applicantOf(fields) {
  const get = (n) => fields.find((f) => f.name === n)?.value.trim() || void 0;
  const email = get("email");
  return { name: get("name"), email: email && isEmail(email) ? email : void 0, phone: get("phone") };
}
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
function buildApplyEmail(v, meta = {}) {
  const when = meta.when ?? /* @__PURE__ */ new Date();
  const time = new Intl.DateTimeFormat("ar", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Hebron" }).format(when);
  const title = (FORM_TITLES[v.form] ?? { ar: v.form, en: v.form })[v.lang === "en" ? "en" : "ar"] || v.form;
  const who = applicantOf(v.fields);
  const subject = `\u0637\u0644\u0628 \u062C\u062F\u064A\u062F: ${title}`;
  const rows = v.fields.map((f) => `<tr><td style="padding:10px 0;border-bottom:1px solid #eee8f5;color:#6b6280;width:170px;vertical-align:top">${esc(f.label)}</td><td dir="auto" style="padding:10px 0;border-bottom:1px solid #eee8f5;font-weight:600;white-space:pre-line">${esc(f.value)}</td></tr>`).join("\n      ");
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f3f0f8">
<div dir="rtl" style="max-width:640px;margin:0 auto;padding:24px 16px;font-family:Tahoma,'Segoe UI',Arial,sans-serif;color:#1d1530;text-align:right">
  <div style="background:#5B2096;color:#ffffff;border-radius:24px 0 24px 0;padding:24px 28px">
    <div style="font-size:13px;opacity:.8">\u0645\u0648\u0642\u0639 ClearUp \xB7 ${esc(title)}</div>
    <div style="font-size:22px;font-weight:700;margin-top:6px">${esc(subject)}</div>
  </div>
  <div style="background:#ffffff;border-radius:16px;margin-top:12px;padding:8px 28px">
    <table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px">
      ${rows}
    </table>
  </div>
  <p style="font-size:12px;color:#8a8496;line-height:1.7;margin-top:16px">${who.email ? "\u0627\u0636\u063A\u0637 \xABReply\xBB \u0628\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0644\u064A\u0635\u0644 \u0631\u062F\u0643 \u0644\u0644\u0645\u062A\u0642\u062F\u0645 \u0645\u0628\u0627\u0634\u0631\u0629. " : ""}\u0623\u064F\u0631\u0633\u0644 \u0645\u0646 \u0635\u0641\u062D\u0629 ${v.lang === "en" ? "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629" : "\u0627\u0644\u0639\u0631\u0628\u064A\u0629"} \u0644\u0644\u0645\u0648\u0642\u0639${v.page ? ` (${esc(v.page)})` : ""} \xB7 ${esc(time)}</p>
</div></body></html>`;
  const text = [
    `\u0637\u0644\u0628 \u062C\u062F\u064A\u062F: ${title}`,
    "",
    ...v.fields.map((f) => `${f.label}: ${f.value.replace(/\n/g, " / ")}`),
    "",
    "\u2014",
    `${who.email ? "\u0627\u0636\u063A\u0637 Reply \u0644\u064A\u0635\u0644 \u0631\u062F\u0643 \u0644\u0644\u0645\u062A\u0642\u062F\u0645 \u0645\u0628\u0627\u0634\u0631\u0629. " : ""}\u0645\u0646 \u0627\u0644\u0635\u0641\u062D\u0629 ${v.lang === "en" ? "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629" : "\u0627\u0644\u0639\u0631\u0628\u064A\u0629"} \xB7 ${time}`
  ].join("\n");
  return { subject, html, text };
}
function applyRef(v) {
  return "cu-" + hash([v.form, JSON.stringify(v.fields)].join("|"));
}
async function handleApply(body, ctx) {
  const log = ctx.log ?? ((m, d) => console.error("[apply] " + m, d ? JSON.stringify(d) : ""));
  const b = body && typeof body === "object" ? body : {};
  const now = ctx.now ?? Date.now();
  const elapsed = Number(b.t);
  if (typeof b.fax === "string" && b.fax.trim() || Number.isFinite(elapsed) && elapsed >= 0 && elapsed < 1500) {
    log("dropped (bot check)", { honeypot: !!(typeof b.fax === "string" && b.fax.trim()), elapsed });
    return { status: 200, body: { ok: true } };
  }
  const c = validateApply(body);
  if (!c.ok) return { status: 400, body: { ok: false, reason: "invalid" } };
  const v = c.value;
  const ipHash = hash((ctx.env.INTAKE_SALT ?? "cu-preview") + "|" + ctx.ip);
  const ref = applyRef(v);
  let ins;
  try {
    ins = await ctx.store.tryInsert({ ref, form: v.form, lang: v.lang, page: v.page, payload: v, ipHash }, RATE, new Date(now));
  } catch (err) {
    log("STORE FAILED \u2014 submission NOT kept", { ref, form: v.form, error: String(err.message ?? err).slice(0, 200) });
    return { status: 503, body: { ok: false, reason: "store_failed" } };
  }
  if (ins === "rate") {
    log("rate limited", { ref, form: v.form });
    return { status: 429, body: { ok: false, reason: "rate" } };
  }
  if (ins === "dup") {
    let emailed = null;
    try {
      emailed = await ctx.store.emailedOf(ref);
    } catch {
    }
    if (emailed === true) {
      log("repeat of a delivered application", { ref, form: v.form });
      return { status: 200, body: { ok: true } };
    }
    log("repeat of a stored-but-unsent application \u2014 delivering now", { ref, form: v.form });
  }
  const to = [ctx.contactTo, ctx.env.CONTACT_TO].map((x) => (x ?? "").trim()).find((x) => isEmail(x));
  const key = ctx.env.RESEND_API_KEY?.trim();
  if (!to || !key) {
    log("stored, email not configured (NOT delivered)", { ref, form: v.form, missing: !key ? "RESEND_API_KEY" : "receiving address" });
    try {
      await ctx.store.markEmailed(ref, false, "not_configured");
    } catch {
    }
    return { status: 200, body: { ok: true } };
  }
  const mail = buildApplyEmail(v, { when: new Date(now) });
  const from = ctx.env.CONTACT_FROM?.trim() || DEFAULT_FROM;
  const r = await sendViaResend({ apiKey: key, from, to, replyTo: applicantOf(v.fields).email, mail, idempotencyKey: ref, fetchImpl: ctx.fetchImpl, baseUrl: ctx.env.RESEND_BASE_URL || void 0 });
  try {
    await ctx.store.markEmailed(ref, r.ok, r.ok ? void 0 : "resend " + r.status);
  } catch {
  }
  if (!r.ok) log("stored, email failed (NOT delivered)", { ref, form: v.form, resendStatus: r.status });
  else log("stored and delivered", { ref, form: v.form });
  return { status: 200, body: { ok: true } };
}
function hash(s) {
  let h1 = 2166136261, h2 = 16777619;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619);
    h2 = Math.imul(h2 + c, 2246822519);
  }
  return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16);
}
export {
  FORM_TITLES,
  RATE,
  applicantOf,
  applyRef,
  buildApplyEmail,
  handleApply,
  validateApply
};
