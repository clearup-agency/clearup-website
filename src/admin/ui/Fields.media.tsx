'use client';
import { useRef, useState } from 'react';
import type { Field } from '@/admin/content';
import { blocksToText, textToBlocks } from '@/admin/blocks';
import { fmtSize, importLink, stepText, uploadFile, type Preset, type Step } from './upload';
import { checkFontAction } from '@/admin/actions';
import { PRESETS, DEFAULT_AR, DEFAULT_EN, asFontChoice, fontLoad, fontStack, type FontChoice } from '@/lib/fonts';
import { IcImage } from './icons';
import { FieldList } from './Fields';
import type { Lang, P } from './Fields.shared';

export function BlockInput({ id, value, onChange }: { id: string; value: any; onChange: (v: any) => void }) {
  const v = value && typeof value === 'object' ? value : { _type: 'localeBlock', ar: [], en: [] };
  const [text, setText] = useState<Record<Lang, string | null>>({ ar: null, en: null });
  return (
    <>
      <div className="bi">
        {(['ar', 'en'] as const).map((l) => (
          <div className="bi__c" data-lang={l} key={l}>
            <span className="bi__t" aria-hidden="true">{l === 'ar' ? 'ع' : 'EN'}</span>
            <textarea id={l === 'ar' ? id : `${id}-en`} className="inp" rows={7} dir={l === 'ar' ? 'rtl' : 'ltr'} lang={l} value={text[l] ?? blocksToText(v[l])}
              onChange={(e) => { setText({ ...text, [l]: e.target.value }); onChange({ ...v, _type: 'localeBlock', [l]: textToBlocks(e.target.value) }); }} />
          </div>
        ))}
      </div>
      <span className="desc" style={{ marginTop: 4 }}>سطر فارغ = فقرة جديدة · ابدأ السطر بـ «- » لنقاط · «## » لعنوان فرعي</span>
    </>
  );
}

/** Image or video: preview, upload (button or drag-and-drop), remove, plus its own small fields (alt text…). */
export function MediaInput({ f, value, onChange, lang, path }: P) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [over, setOver] = useState(false);
  const isVideo = f.type === 'file';
  const v = value && typeof value === 'object' ? value : null;
  const url: string | undefined = v?.url || v?.localSrc;
  const extra = (f.fields ?? []).filter((x) => x.name !== 'asset');
  // «أعمال العملاء (ستوري)»: compressed on the way in (story image/video, logo) + a Google Drive link instead of a file
  const compress = f.options?.compress;
  const preset: Preset | undefined = compress === 'logo' ? 'logo' : compress === 'story' ? (isVideo ? 'story-video' : 'story-image') : undefined;
  const [sizes, setSizes] = useState<{ before?: number; after?: number | null } | null>(null);
  const [step, setStep] = useState<Step | null>(null);
  const [link, setLink] = useState('');

  async function pick(file?: File | null) {
    if (!file) return;
    setErr(''); setBusy(true); setSizes(null); setStep(null);
    try {
      const u = await uploadFile(file, preset, setStep);
      onChange({ ...(v ?? {}), _type: f.type, url: u.url, ...(isVideo ? {} : { width: u.width, height: u.height }) });
      if (u.before) setSizes({ before: u.before, after: u.after });
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  }
  async function fromLink() {
    if (!link.trim()) return;
    setErr(''); setBusy(true); setSizes(null); setStep(null);
    try {
      const r = await importLink(link.trim(), compress === 'logo' ? 'logo' : 'story', setStep);
      const want = isVideo ? 'video' : 'image';
      if (r.kind === 'embed') throw new Error('روابط يوتيوب وإنستغرام وفيسبوك الصقها في مربع «ضيف أعمال» (صفحة «أعمال العملاء»).');
      if (!r.url || r.kind !== want) throw new Error(r.folder ? 'هذا رابط مجلد. استخدم صفحة «أعمال العملاء» لإضافة مجلد كامل.' : `هذا الرابط ${r.kind === 'video' ? 'فيديو' : 'صورة'}، ضعه في خانة ${r.kind === 'video' ? 'الفيديو' : 'الصورة'}`);
      onChange({ ...(v ?? {}), _type: f.type, url: r.url, ...(isVideo ? {} : { width: r.width, height: r.height }) });
      setSizes({ before: r.before, after: r.after });
      setLink('');
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className={over ? 'drop' : undefined}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files?.[0]); }}>
      <div className="img">
        <div className="img__pv">
          {url ? (isVideo ? <video src={url} muted playsInline preload="metadata" controls /> : <img src={url} alt="" />) : <span><IcImage /><br />لا يوجد {isVideo ? 'فيديو' : 'صورة'}</span>}
        </div>
        <div className="img__acts">
          <div className="row2">
            <button type="button" className="btn btn--soft" onClick={() => input.current?.click()} disabled={busy}>
              {busy ? 'جارٍ الرفع…' : url ? (isVideo ? 'تغيير الفيديو' : 'تغيير الصورة') : (isVideo ? 'رفع فيديو' : 'رفع صورة')}
            </button>
            {url && !busy && <button type="button" className="btn btn--ghost" onClick={() => onChange(undefined)}>إزالة</button>}
          </div>
          {busy && <div className="prog"><i /></div>}
          {busy && step && <span className="desc">{stepText(step)}</span>}
          {err && <span className="err">{err}</span>}
          {sizes && <span className="desc ok">تم الضغط: <bdi dir="ltr">{fmtSize(sizes.before)} → {fmtSize(sizes.after)}</bdi></span>}
          <span className="desc">{preset === 'story-video' ? 'أي حجم: الفيديو الكبير بينضغط على جهازك أولاً، وبعدين إلى 720p (~10 MB للدقيقة)' : preset ? 'PNG أو JPG أو WebP بأي حجم، بتنضغط لحالها' : isVideo ? 'MP4 · يُفضّل أقل من 4 ميغابايت' : 'PNG أو JPG أو WebP — أو اسحب الصورة إلى هنا'}</span>
          {preset && (
            <div className="row2 linkrow">
              <input type="url" className="inp" dir="ltr" placeholder="أو الصق رابط (Drive، يوتيوب، إنستغرام، فيسبوك)" value={link} onChange={(e) => setLink(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); fromLink(); } }} disabled={busy} aria-label="رابط" />
              <button type="button" className="btn btn--soft" onClick={fromLink} disabled={busy || !link.trim()}>استيراد</button>
            </div>
          )}
          <input ref={input} type="file" hidden accept={isVideo ? (preset ? 'video/*' : 'video/mp4') : 'image/png,image/jpeg,image/webp,image/svg+xml,image/gif'} onChange={(e) => pick(e.target.files?.[0])} />
        </div>
      </div>
      {url && extra.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <FieldList fields={extra} value={v} onChange={(x) => onChange({ ...x, _type: f.type })} lang={lang} path={path} />
        </div>
      )}
    </div>
  );
}

const SAMPLE = { ar: 'لا نبيع تصاميم. نبني أنظمة أرباح ١٢٣', en: 'We build profit systems. 0123' };

/** A font: a ready one, any Google Fonts link (pasted → checked at Google → used), or an uploaded file. */
export function FontInput({ f, value, onChange, id }: { f: Field; value: any; onChange: (v: any) => void; id: string }) {
  const script = ((f.options as { script?: string } | undefined)?.script === 'en' ? 'en' : 'ar') as Lang;
  const cur: FontChoice = asFontChoice(value, script === 'en' ? DEFAULT_EN : DEFAULT_AR);
  const [mode, setMode] = useState<FontChoice['kind']>(cur.kind);
  const [paste, setPaste] = useState(cur.kind === 'google' ? `https://fonts.google.com/specimen/${cur.family.replace(/ /g, '+')}` : '');
  const [st, setSt] = useState<{ busy?: boolean; err?: string; ok?: string }>({});
  const file = useRef<HTMLInputElement>(null);
  const presets = Object.entries(PRESETS).filter(([k, p]) => p.script === 'both' || p.script === script || k === 'thmanyah');
  const load = fontLoad(cur);

  async function check(text: string) {
    if (!text.trim()) return;
    setSt({ busy: true });
    try {
      const r = await checkFontAction(text);
      if (r.ok) {
        onChange({ kind: 'google', family: r.family, weights: r.weights });
        setSt({ ok: `تم ✓ «${r.family}» — الأوزان: ${r.weights.join('، ')}` });
      } else setSt({ err: r.error });
    } catch { setSt({ err: 'تعذّر الاتصال، حاول مرة أخرى' }); }
  }
  async function upload(fl?: File | null) {
    if (!fl) return;
    if (!/\.(woff2?|ttf|otf)$/i.test(fl.name)) { setSt({ err: 'ارفع ملف خط: woff2 أو woff أو ttf أو otf' }); return; }
    setSt({ busy: true });
    try {
      const u = await uploadFile(fl);
      const family = (fl.name.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9 -]+/g, ' ').trim() || 'Custom Font').slice(0, 50);
      onChange({ kind: 'file', family, url: u.url });
      setSt({ ok: `تم رفع «${fl.name}» ✓` });
    } catch (e) { setSt({ err: (e as Error).message }); }
    if (file.current) file.current.value = '';
  }
  return (
    <div className="font">
      {load.href && <link rel="stylesheet" href={load.href} />}
      {load.faceCss && <style>{load.faceCss}</style>}
      <div className="seg" role="group" aria-label="مصدر الخط">
        <button type="button" aria-pressed={mode === 'preset'} onClick={() => setMode('preset')}>خطوط جاهزة</button>
        <button type="button" aria-pressed={mode === 'google'} onClick={() => setMode('google')}>Google Fonts</button>
        <button type="button" aria-pressed={mode === 'file'} onClick={() => setMode('file')}>رفع ملف</button>
      </div>
      {mode === 'preset' && (
        <select id={id} className="inp" value={cur.kind === 'preset' ? cur.id : ''} onChange={(e) => { onChange({ kind: 'preset', id: e.target.value }); setSt({}); }}>
          {cur.kind !== 'preset' && <option value="">— اختر —</option>}
          {presets.map(([k, p]) => <option key={k} value={k}>{p.label}</option>)}
        </select>
      )}
      {mode === 'google' && (
        <>
          <div className="font__row">
            <input id={id} className="inp" dir="ltr" placeholder="https://fonts.google.com/specimen/Cairo" value={paste}
              onChange={(e) => setPaste(e.target.value)}
              onPaste={(e) => { const t = e.clipboardData.getData('text'); if (t) { e.preventDefault(); setPaste(t); check(t); } }}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(paste); } }} />
            <button type="button" className="btn btn--soft" disabled={st.busy || !paste.trim()} onClick={() => check(paste)}>{st.busy ? '…' : 'استخدم'}</button>
          </div>
          <span className="desc">افتح fonts.google.com، اختر خطاً، وانسخ رابط صفحته أو رابط «Get embed code» والصقه هنا. أو اكتب اسمه فقط.</span>
        </>
      )}
      {mode === 'file' && (
        <div className="font__row">
          <button type="button" className="btn btn--soft" disabled={st.busy} onClick={() => file.current?.click()}>{st.busy ? 'جارٍ الرفع…' : 'رفع ملف خط (woff2)'}</button>
          <input ref={file} type="file" hidden accept=".woff2,.woff,.ttf,.otf,font/woff2,font/woff,font/ttf,font/otf" onChange={(e) => upload(e.target.files?.[0])} />
        </div>
      )}
      {st.err && <span className="err">{st.err}</span>}
      {st.ok && <span className="ok">{st.ok}</span>}
      <div className="font__pv" dir={script === 'ar' ? 'rtl' : 'ltr'} style={{ fontFamily: fontStack(cur, script) }}>
        <b>{SAMPLE[script]}</b>
        <span>{cur.kind === 'preset' ? PRESETS[cur.id]?.label : cur.family}</span>
      </div>
    </div>
  );
}
