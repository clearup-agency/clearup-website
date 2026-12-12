import type { Field } from '@/admin/content';

/* Types shared by Fields.tsx, Fields.media.tsx and Fields.array.tsx. */

export type Lang = 'ar' | 'en';
export type P = { f: Field; value: any; onChange: (v: any) => void; lang: Lang; path: string };
export const join = (a: string, b: string | number) => (a ? `${a}.${b}` : String(b));
