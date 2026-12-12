'use client';
import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { cdnImage } from '@/lib/cdn';
import { numDir } from '@/lib/rules';
import SectionHead from './SectionHead';
import { Viewer } from './StoryViewer';
import { T, addSeen, hasMedia, keyOf, kindOf, noop, seenRaw, seenSub, thumbOf, type Client, type Data, type Lang } from './ClientStories.shared';

/* «أعمال عملائنا» as Instagram stories: a row of client logos in gradient rings; tapping one opens a
   full-screen viewer that flips through that client's works (images 5 s each, videos their own length).
   Page weight: only the small logo thumbnails load with the page (lazy); a story's image/video is fetched
   when it is opened, plus the next item's image/poster as a preload. Nothing else. */

export default function ClientStories({ s, lang, hrefs }: { s: Data; lang?: string; hrefs?: Record<string, string> }) {
  const L: Lang = lang === 'en' ? 'en' : 'ar';
  const t = T[L];
  // works only (a client's testimonial and project story live on its own page and in «آراء العملاء»)
  const clients = (s.clients ?? []).filter((c) => c && (c.items ?? []).some(hasMedia))
    .map((c) => ({ _key: c._key, name: c.name, logo: c.logo, items: (c.items ?? []).filter(hasMedia), href: (c._key && hrefs?.[c._key]) || undefined }));
  const [open, setOpen] = useState<{ c: number; i: number } | null>(null);
  const raw = useSyncExternalStore(seenSub, seenRaw, () => '[]');
  const seen = useMemo<string[]>(() => { try { return JSON.parse(raw); } catch { return []; } }, [raw]);
  const opener = useRef<HTMLButtonElement | null>(null);
  const rings = useRef<(HTMLButtonElement | null)[]>([]);
  const ringOf = useCallback((ci: number) => rings.current[ci] ?? null, []);
  const markSeen = useCallback((k: string) => addSeen(k), []);

  if (!clients.length && !s._rule) return null;
  return (
    <section className="cstories section section--tight" id="client-works">
      <div className="wrap">
        {(s.title || s.eyebrow) && <SectionHead dark index={s.index} eyebrow={s.eyebrow} title={s.title} lead={s.lead} />}
        <ul className="cstories__tray" aria-label={t.list}>
          {clients.map((c, ci) => {
            const k = keyOf(c, ci);
            const isSeen = seen.includes(k);
            return (
              <li key={k}>
                <button type="button" className={'sring' + (isSeen ? ' is-seen' : '')} ref={(el) => { rings.current[ci] = el; }}
                  aria-label={t.open(c.name || '') + (isSeen ? ' · ' + t.seen : '')}
                  onClick={(e) => { opener.current = e.currentTarget; setOpen({ c: ci, i: 0 }); }}>
                  <span className="sring__ring" aria-hidden="true">
                    <span className="sring__in">
                      {c.logo?.src
                        ? <img src={cdnImage(c.logo.src, 160, true)} alt="" width={80} height={80} loading="lazy" decoding="async" />
                        : <b>{(c.name || '?').trim().charAt(0)}</b>}
                    </span>
                  </span>
                  <span className="sring__name">{c.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {s.hint && <p className="cstories__hint">{s.hint}</p>}
        {/* admin preview only: why visitors don't see this section yet (lib/rules.ts) */}
        {s._rule && !s._rule.show && (
          <p className="ph-admin cstories__rule">{L === 'ar'
            ? `مخفي عن الزوار حتى تضيف أول عميل حقيقي له عمل واحد على الأقل. العملاء التجريبيون لا يظهرون للزوار.`
            : `Hidden from visitors until the first real client has at least one work. Sample clients never show.`}</p>
        )}
      </div>
      {open && createPortal(
        <Viewer clients={clients} start={open} lang={L} onSeen={(ci) => markSeen(keyOf(clients[ci], ci))} originOf={ringOf}
          onClose={() => { setOpen(null); requestAnimationFrame(() => opener.current?.focus()); }} />,
        document.body,
      )}
    </section>
  );
}

// ——— the same viewer elsewhere: a client's works as a grid (its page) and one video (a testimonial) ———

/** A client's works as a grid of 9:16 tiles; a tile opens the story viewer at that work. */
export function StoryGrid({ client, lang, label }: { client: Client; lang?: string; label?: string }) {
  const L: Lang = lang === 'en' ? 'en' : 'ar';
  const t = T[L];
  const items = (client.items ?? []).filter(hasMedia);
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const one = useMemo(() => [{ ...client, href: undefined, items }], [client, items]);
  if (!items.length) return null;
  return (
    <>
      <ul className="wgrid" aria-label={label}>
        {items.map((it, i) => {
          const th = thumbOf(it);
          const k = kindOf(it);
          return (
            <li key={it._key ?? i}>
              <button type="button" className="wgrid__tile" onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }} aria-label={t.work(client.name || '', i + 1)}>
                {th ? <img src={th} alt={it.image?.alt || it.caption || ''} width={270} height={480} loading="lazy" decoding="async" /> : <span className="wgrid__blank" aria-hidden="true">{k === 'instagram' ? 'Instagram' : ''}</span>}
                {k !== 'image' && <span className="clip__play" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ul>
      {open !== null && createPortal(
        <Viewer clients={one} start={{ c: 0, i: open }} lang={L} onSeen={noop} originOf={() => opener.current} onClose={() => { setOpen(null); requestAnimationFrame(() => opener.current?.focus()); }} />,
        document.body,
      )}
    </>
  );
}

/** «آراء العملاء» as Instagram stories: one round avatar per client with a testimonial (the frame of their
 *  video, a ring in ClearUp's purple, the name under it, the result as a small badge); tapping opens the same
 *  full-screen viewer as the client works and runs on to the next client by itself. Only the small avatars load
 *  with the page; a video is fetched when its story is opened (plus the next one's poster). The list is built
 *  on the server by lib/tstories.ts (empty fields left out, nothing invented). */
export function TestimonialStories({ clients, lang, kind = 'testimonial' }: { clients: Client[]; lang?: string; kind?: 'testimonial' | 'work' }) {
  const L: Lang = lang === 'en' ? 'en' : 'ar';
  const t = T[L];
  // the Work page's row: «شاهد أعمال …» instead of «شاهد رأي …»
  const openLabel = kind === 'work' ? t.open : t.topen;
  const listLabel = kind === 'work' ? t.wlist : t.tlist;
  const list = useMemo(() => clients
    .map((c) => ({ ...c, items: (c.items ?? []).filter(hasMedia), more: c.href ? t.more : undefined }))
    .filter((c) => c.items.length > 0), [clients, t.more]);
  const [open, setOpen] = useState<number | null>(null);
  const raw = useSyncExternalStore(seenSub, seenRaw, () => '[]');
  const seen = useMemo<string[]>(() => { try { return JSON.parse(raw); } catch { return []; } }, [raw]);
  const opener = useRef<HTMLButtonElement | null>(null);
  const rings = useRef<(HTMLButtonElement | null)[]>([]);
  const ringOf = useCallback((ci: number) => rings.current[ci] ?? null, []);
  const pre = kind === 'work' ? 'w:' : 't:';
  const tkey = (c: Client, i: number) => pre + keyOf(c, i);
  const markSeen = useCallback((ci: number) => addSeen(pre + keyOf(list[ci], ci)), [list, pre]);
  if (!list.length) return null;
  return (
    <>
      <ul className={'tstories' + (kind === 'work' ? ' tstories--work' : '')} aria-label={listLabel}>
        {list.map((c, ci) => {
          const isSeen = seen.includes(tkey(c, ci));
          const who = c.person || c.name || '';
          const sub = c.person ? c.name : c.role;
          return (
            <li key={tkey(c, ci)} data-rec-story={c._key || undefined} data-rec-case={c._key || undefined}>
              <button type="button" className={'sring tring' + (isSeen ? ' is-seen' : '')} ref={(el) => { rings.current[ci] = el; }}
                aria-label={openLabel(who) + (c.person && c.name ? ' · ' + c.name : '') + (isSeen ? ' · ' + t.seen : '')}
                onClick={(e) => { opener.current = e.currentTarget; setOpen(ci); }}>
                <span className="sring__ring" aria-hidden="true">
                  <span className="sring__in">
                    {c.thumb
                      ? <img src={c.thumb} alt="" width={160} height={160} loading="lazy" decoding="async" />
                      : c.logo?.src ? <img src={cdnImage(c.logo.src, 160, true)} alt="" width={80} height={80} loading="lazy" decoding="async" />
                        : <b>{who.trim().charAt(0) || '?'}</b>}
                  </span>
                  {c.metric && <span className="tring__badge" dir={numDir(c.metric.v)}>{c.metric.v}</span>}
                </span>
                <span className="sring__name">{who}</span>
                {sub && <span className="tring__sub">{sub}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {open !== null && createPortal(
        <Viewer clients={list} start={{ c: open, i: 0 }} lang={L} onSeen={markSeen} originOf={ringOf}
          onClose={() => { setOpen(null); requestAnimationFrame(() => opener.current?.focus()); }} />,
        document.body,
      )}
    </>
  );
}
