import type { Raw } from '@/lib/view';
import { fileUrl } from '@/lib/cdn';
import SectionHead from '../SectionHead';
import VideoEmbed from './VideoEmbed';
import { playable } from '@/lib/video';
import { Ph } from './Ph';

/* «فيديو» (Dec 6, 2026; covers and in-place play Dec 7): one or more videos in the page. Each video is an uploaded
   file (or a Drive / Instagram link imported into one from the admin) or a pasted link (Instagram, YouTube, Drive),
   with an optional cover image and length. layout "side": the text on one side, the first video (16:9) on the
   other; otherwise a row of 9:16 reels (shape "wide" → 16:9 cards). A video with nothing to play is left out, and a
   section with no video at all shows only its text (empty slots wait quietly for the admin). */

type L = 'ar' | 'en';
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const list = (v: unknown): Raw[] => (Array.isArray(v) ? v.filter(Boolean) : []);

function One({ it, lang, tall }: { it: Raw; lang: L; tall?: boolean }) {
  return <VideoEmbed link={str(it.link).trim()} file={fileUrl(it.file)} cover={fileUrl(it.cover)} title={str(it.t)} dur={str(it.dur)} lang={lang} tall={tall} />;
}

export default function VideoSection({ s, lang }: { s: Raw; lang: L }) {
  const items = list(s.items).filter((it) => playable(str(it.link).trim(), fileUrl(it.file)));
  const text = str(s.text);
  if (!items.length && !text) return null;
  const side = s.layout === 'side';
  const wide = s.shape === 'wide';
  return (
    <section className={'vvideo section' + (side ? ' vvideo--side' : '')} id={str(s.anchor) || undefined}>
      <div className="wrap">
        {side && items[0] ? (
          <div className="vvideo__split">
            <div className="vvideo__copy" data-reveal>
              <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />
              {text && text.split(/\n{2,}/).map((p, i) => <p key={i} className="vvideo__text"><Ph t={p} /></p>)}
            </div>
            <div data-reveal><One it={items[0]} lang={lang} /></div>
          </div>
        ) : (
          <>
            <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />
            {text && text.split(/\n{2,}/).map((p, i) => <p key={i} className="vvideo__text" data-reveal><Ph t={p} /></p>)}
            {items.length > 0 && (
              <ul className={'vvideo__grid vvideo__grid--' + Math.min(items.length, 3) + (wide ? ' is-wide' : '')}>
                {items.map((it, i) => (
                  <li key={i} data-reveal style={{ ['--i' as string]: i }}>
                    <One it={it} lang={lang} tall={!wide} />
                    {str(it.d) && <p className="vvideo__d"><Ph t={it.d} /></p>}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}
