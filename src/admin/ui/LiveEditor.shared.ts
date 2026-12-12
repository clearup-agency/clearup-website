import { CASES, PAGE_IDS } from '@/lib/pages';

/* Types and constants shared by LiveEditor.tsx and LiveEditor.parts.tsx. */

export type Tab = 'sections' | 'settings' | 'history';
export type Device = 'desktop' | 'mobile';
export type Version = { id: number; at: string; action: string; detail: string | null };
export const FREE = ['clientStoriesSection', 'textImageSection', 'gallerySection', 'statsSection'];
export type EditPage = (typeof PAGE_IDS)[number] | typeof CASES;
// every page of the site (Nov 25, 2026: the new pages — sectors, the accelerator, the assessment — were missing here,
// so their sections couldn't be found in the admin)
export const PAGE_ORDER: EditPage[] = ['home', 'services', 'svc-ai', 'svc-digital', 'svc-training', 'svc-innovation', 'work', CASES, 'about', 'contact', 'sectors', 'sector-development', 'sector-education', 'sector-relief', 'sector-health', 'sector-commercial', 'accelerator', 'grant', 'empower-her', 'assessment'];
export const DESKTOP_W = 1280;
export const ACTION: Record<string, string> = {
  publish: 'نشر من المحرر', edit: 'تعديل قسم', settings: 'تعديل الإعدادات', hide: 'إخفاء قسم', show: 'إظهار قسم', reorder: 'تغيير الترتيب',
  add: 'إضافة قسم', duplicate: 'نسخ قسم', delete: 'حذف قسم', import: 'استيراد نسخة', restore: 'استرجاع نسخة', seed: 'تحميل المحتوى الأولي',
};
export const fmt = (s: string) => new Intl.DateTimeFormat('ar', { dateStyle: 'medium', timeStyle: 'short', numberingSystem: 'latn' }).format(new Date(s));
export const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
