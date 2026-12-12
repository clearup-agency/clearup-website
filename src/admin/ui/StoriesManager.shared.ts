import { newKey } from '@/admin/content';
import { facebookVideo, instagramPost, youtubeId } from '@/lib/links';
import { slugify } from '@/lib/pages';
import type { Imported, Step } from './upload';

/* Types and helpers shared by StoriesManager.tsx, StoriesManager.editor.tsx and StoriesManager.parts.tsx. */

export type Ls = { _type?: string; ar?: string; en?: string };
export type StoryItem = { _key: string; _type?: string; caption?: Ls; image?: { _type?: string; url?: string; width?: number; height?: number; alt?: Ls }; video?: { _type?: string; url?: string }; link?: string; duration?: number; source?: string };
export type Pic = { _type?: string; url?: string; width?: number; height?: number; alt?: Ls };
export type Metric = { _key: string; _type?: string; v?: Ls; l?: Ls };
export type StoryClient = {
  _key: string; _type?: string; name?: Ls; logo?: Pic; items?: StoryItem[];
  /** its page's address (/<lang>/work/<slug>/), written on save from the English name */
  slug?: string; caseKey?: string;
  /** «رأي العميل»: what they said (+ a video of them speaking) — shown in «آراء العملاء» and on its page */
  testimonial?: { quote?: Ls; name?: Ls; role?: Ls; item?: StoryItem };
  /** «قصة المشروع»: its page — the challenge, what we did, results (number + label), a cover */
  story?: { challenge?: Ls; solution?: Ls; results?: Metric[]; cover?: Pic };
};
const filledS = (v?: Ls) => !!((v?.ar ?? '').trim() || (v?.en ?? '').trim()) && !/\[[^\]]*\]/.test(`${v?.ar ?? ''}${v?.en ?? ''}`);
export const hasTestimonial = (c: StoryClient) => filledS(c.testimonial?.quote) || !!(c.testimonial?.item && (c.testimonial.item.video?.url || c.testimonial.item.image?.url || c.testimonial.item.link));
export const hasStory = (c: StoryClient) => filledS(c.story?.challenge) || filledS(c.story?.solution) || (c.story?.results ?? []).some((m) => filledS(m.v) && filledS(m.l));

export type Job = { id: string; client: string; batch: string; idx: number; label: string; source: string; step: Step | null; error?: string; retry?: () => void };

const CLD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/(image|video)\/upload\/)(?:v\d+\/)?(.+?)(\.[a-z0-9]{2,5})?$/i;
/** a small 9:16 picture for the card */
export function thumbOf(it: StoryItem): string | null {
  const v = it.video?.url;
  if (v) { const m = CLD.exec(v); return m ? `${m[1]}so_0,c_fill,w_240,h_426,q_auto/${m[3]}.jpg` : null; }
  const i = it.image?.url;
  if (i) { const m = CLD.exec(i); return m ? `${m[1]}c_fill,w_240,h_426,q_auto,f_auto/${m[3]}${m[4] ?? ''}` : i; }
  const yt = youtubeId(it.link);
  if (yt) return `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
  return null;
}
export const logoThumb = (u?: string) => { const m = u ? CLD.exec(u) : null; return m ? `${m[1]}c_fill,w_120,h_120,q_auto,f_auto/${m[3]}${m[4] ?? ''}` : u; };
export function sourceOf(it: StoryItem): 'youtube' | 'instagram' | 'facebook' | 'drive' | 'upload' | 'link' {
  if (it.source === 'youtube' || it.source === 'instagram' || it.source === 'facebook' || it.source === 'drive' || it.source === 'upload') return it.source;
  if (youtubeId(it.link)) return 'youtube';
  if (instagramPost(it.link)) return 'instagram';
  if (facebookVideo(it.link)) return 'facebook';
  if (it.link && /google\.com/.test(it.link)) return 'drive';
  if (it.video?.url || it.image?.url) return 'upload';
  return 'link';
}
export const SRC: Record<string, string> = { youtube: 'يوتيوب', instagram: 'إنستغرام', facebook: 'فيسبوك', drive: 'درايف', upload: 'من جهازك', link: 'رابط', direct: 'رابط' };
export const kindOf = (it: StoryItem) => (it.video?.url || youtubeId(it.link) || instagramPost(it.link) || facebookVideo(it.link) ? 'video' : 'image');
export const nm = (c: StoryClient) => (c.name?.ar || c.name?.en || '').trim();
export const arNum = (n: number) => String(n);

export function asItems(r: Imported): StoryItem[] {
  const base = () => ({ _key: newKey(), _type: 'storyItem' });
  const one = (x: Imported): StoryItem =>
    x.kind === 'embed' ? { ...base(), link: x.link, source: x.source }
      : x.kind === 'video' ? { ...base(), video: { _type: 'file', url: x.url }, ...(x.link ? { link: x.link } : {}), source: x.source ?? 'upload' }
        : { ...base(), image: { _type: 'image', url: x.url, width: x.width, height: x.height }, ...(x.link ? { link: x.link } : {}), source: x.source ?? 'upload' };
  return r.items ? r.items.map(one) : [one(r)];
}

/** the client's page address (made from the English name when saving) */
export function slugFor(c: StoryClient): string {
  const fromName = slugify(c.name?.en || '');
  if (c.slug && !(c.slug.startsWith('client-') && fromName)) return c.slug;
  return fromName || 'client-' + slugify(c._key).slice(-8);
}
