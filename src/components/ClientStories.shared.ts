import { cdnImage, storyEmbed, storyPoster } from '@/lib/cdn';

/* Types, strings and helpers shared by ClientStories.tsx (the rings/grid) and StoryViewer.tsx (the viewer). */

export type Img = { src: string; alt?: string; width?: number; height?: number };
export type Item = { _key?: string; image?: Img | null; video?: string | null; link?: string | null; caption?: string; duration?: number; quote?: string };
/** person / role / metric / thumb / more: a testimonial story (TestimonialStories below) — shown over the video */
export type Client = { _key?: string; name?: string; logo?: Img | null; items?: Item[]; href?: string; person?: string; role?: string; metric?: { v: string; l: string } | null; thumb?: string; more?: string };
export type Data = { index?: string; eyebrow?: string; title?: string; lead?: string; hint?: string; clients?: Client[]; _rule?: { show: boolean; ready: number } };
export type Lang = 'ar' | 'en';

export const T = {
  ar: {
    list: 'أعمال العملاء كقصص', open: (n: string) => `شاهد أعمال ${n}`, viewer: (n: string) => `أعمال ${n}`,
    close: 'إغلاق', next: 'العمل التالي', prev: 'العمل السابق', nextClient: 'العميل التالي', prevClient: 'العميل السابق',
    pause: 'إيقاف مؤقت', play: 'متابعة', mute: 'كتم الصوت', unmute: 'تشغيل الصوت',
    pos: (i: number, n: number) => `العمل ${i} من ${n}`, work: (n: string, i: number) => `${n} — عمل ${i}`,
    loading: 'جارٍ التحميل…', failed: 'تعذّر تحميل هذا العمل', seen: 'شوهدت', page: (n: string) => `صفحة ${n}: القصة كاملة`,
    tlist: 'آراء العملاء كقصص', wlist: 'أعمالنا كقصص', topen: (n: string) => `شاهد رأي ${n}`, more: 'القصة كاملة',
  },
  en: {
    list: 'Client work as stories', open: (n: string) => `View ${n}'s work`, viewer: (n: string) => `${n}'s work`,
    close: 'Close', next: 'Next work', prev: 'Previous work', nextClient: 'Next client', prevClient: 'Previous client',
    pause: 'Pause', play: 'Resume', mute: 'Mute', unmute: 'Unmute',
    pos: (i: number, n: number) => `Work ${i} of ${n}`, work: (n: string, i: number) => `${n} — work ${i}`,
    loading: 'Loading…', failed: 'This work could not be loaded', seen: 'viewed', page: (n: string) => `${n}: the full story`,
    tlist: 'Client testimonials as stories', wlist: 'Our work as stories', topen: (n: string) => `Watch ${n}`, more: 'The full story',
  },
};

export const noop = () => {};
export const IMAGE_MS = 5000;
export const EMBED_MS = 15000; // an Instagram post has no clock we can read: 15 s unless the admin set its seconds
const SEEN_KEY = 'cu-stories-seen';
export const keyOf = (c: Client, i: number) => c._key || c.name || String(i);
export const hasMedia = (it: Item | undefined) => !!it && !!(it.video || it.image?.src || storyEmbed(it.link) || it.quote?.trim());
// what an item plays: its own video, else a YouTube/Instagram link, else its image
export const kindOf = (it: Item): 'video' | 'youtube' | 'instagram' | 'facebook' | 'image' => (it.video ? 'video' : storyEmbed(it.link)?.kind ?? 'image');

// which clients this visitor already watched (grey ring), kept in this browser only
export const seenRaw = () => { try { return localStorage.getItem(SEEN_KEY) || '[]'; } catch { return '[]'; } };
export const seenSub = (cb: () => void) => { window.addEventListener('cu-seen', cb); window.addEventListener('storage', cb); return () => { window.removeEventListener('cu-seen', cb); window.removeEventListener('storage', cb); }; };
export function addSeen(k: string) {
  try {
    const list: string[] = JSON.parse(seenRaw());
    if (list.includes(k)) return;
    localStorage.setItem(SEEN_KEY, JSON.stringify([...list, k].slice(-200)));
    window.dispatchEvent(new Event('cu-seen'));
  } catch { /* private mode: rings just stay coloured */ }
}

export function preload(it: Item | undefined) {
  if (!it) return;
  const e = !it.video ? storyEmbed(it.link) : null;
  const src = it.video ? storyPoster(it) : e?.kind === 'youtube' ? `https://i.ytimg.com/vi/${e.id}/hqdefault.jpg` : it.image?.src ? cdnImage(it.image.src, 1080) : '';
  if (src) { const im = new Image(); im.decoding = 'async'; im.src = src; }
}

// the visitor's own sound choice, kept across stories and across openings during this visit
export const soundPref = { off: false };
// what a story shows before it plays: the same URL the viewer itself uses, so a preload is a cache hit
export const posterOf = (it: Item | undefined): string => {
  if (!it) return '';
  if (it.video) return storyPoster(it);
  const e = storyEmbed(it.link);
  if (e?.kind === 'youtube') return `https://i.ytimg.com/vi/${e.id}/hqdefault.jpg`;
  return it.image?.src ? cdnImage(it.image.src, 1080) : '';
};
export const TURN_MS = 340; // one cube turn between clients
export const EASE = 'cubic-bezier(.22,.8,.24,1)';
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export const thumbOf = (it: Item): string => {
  if (it.video) return storyPoster(it, 540);
  const e = storyEmbed(it.link);
  if (e?.kind === 'youtube') return `https://i.ytimg.com/vi/${e.id}/hqdefault.jpg`;
  return it.image?.src ? cdnImage(it.image.src, 540) : '';
};
