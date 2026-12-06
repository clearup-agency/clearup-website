import type { Raw } from '@/lib/view';
import SectionHead from '../SectionHead';
import VideoEmbed from './VideoEmbed';
import { Ph } from './Blocks';

/* «فيديو» (Dec 6, 2026): one or more videos embedded in the page — an Instagram post or reel, a YouTube video or a
   Google Drive file — each a card that loads its player only when pressed, with «شاهد على …» under it.
   layout "side": the section's text on one side, the (first) video on the other (the AI transformation page's
   «الواقع اليوم»); otherwise a row of video cards. A video with no link yet is left out, and a section with
   no video at all shows only its text (so empty slots wait quietly for the admin to paste a link). */

type L = 'ar' | 'en';
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const list = (v: unknown): Raw[] => (Array.isArray(v) ? v.filter(Boolean) : []);

export default function VideoSection({ s, lang }: { s: Raw; lang: L }) {
  const items = list(s.items).filter((it) => str(it.link).trim());
  const text = str(s.text);
  if (!items.length && !text) return null;
  const side = s.layout === 'side';
  return (
    <section className={'vvideo section' + (side ? ' vvideo--side' : '')} id={str(s.anchor) || undefined}>
      <div className="wrap">
        {side ? (
          <div className="vvideo__split">
            <div className="vvideo__copy" data-reveal>
              <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />
              {text && text.split(/\n{2,}/).map((p, i) => <p key={i} className="vvideo__text"><Ph t={p} /></p>)}
            </div>
            {items[0] && <VideoEmbed link={str(items[0].link)} title={str(items[0].t)} watch={str(items[0].watch)} lang={lang} />}
          </div>
        ) : (
          <>
            <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />
            {text && <p className="vvideo__text" data-reveal><Ph t={text} /></p>}
            {items.length > 0 && (
              <ul className={'vvideo__grid vvideo__grid--' + Math.min(items.length, 3)}>
                {items.map((it, i) => (
                  <li key={i} data-reveal style={{ ['--i' as string]: i }}>
                    <VideoEmbed link={str(it.link)} title={str(it.t)} watch={str(it.watch)} lang={lang} />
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
