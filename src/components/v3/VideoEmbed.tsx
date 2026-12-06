'use client';
import { useState } from 'react';
import { driveLink, instagramPost, youtubeId } from '@/lib/links';

/** One embedded video: a card with a play button; pressing it loads the provider's own player in place (nothing is
 *  fetched before). Instagram and Drive play in a 9:16 box, YouTube (unless it is a Short) in 16:9. Under the card,
 *  «شاهد على إنستغرام ↗» opens the original. Any other link is just that link. */
export default function VideoEmbed({ link, title, watch, lang }: { link: string; title?: string; watch?: string; lang: 'ar' | 'en' }) {
  const [on, setOn] = useState(false);
  const ig = instagramPost(link);
  const yt = youtubeId(link);
  const dr = driveLink(link);
  const src = ig ? `https://www.instagram.com/${ig.type}/${ig.code}/embed/`
    : yt ? `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`
    : dr && dr.kind !== 'folder' ? `https://drive.google.com/file/d/${dr.id}/preview`
    : '';
  const where = ig ? (lang === 'ar' ? 'إنستغرام' : 'Instagram') : yt ? 'YouTube' : dr ? 'Google Drive' : '';
  const wide = !!yt && !/\/shorts\//i.test(link);
  const out = watch || (where ? (lang === 'ar' ? `شاهد على ${where}` : `Watch on ${where}`) : (lang === 'ar' ? 'شاهد الفيديو' : 'Watch the video'));
  const play = lang === 'ar' ? 'تشغيل الفيديو' : 'Play the video';
  return (
    <figure className={'vemb' + (wide ? ' vemb--wide' : '') + (ig ? ' vemb--ig' : '')}>
      <div className="vemb__box">
        {on && src ? (
          <iframe src={src} title={title || play} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
        ) : src ? (
          <button type="button" className="vemb__poster" onClick={() => setOn(true)} aria-label={title ? `${play}: ${title}` : play}>
            <span className="vemb__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
            {title && <span className="vemb__t">{title}</span>}
            {where && <span className="vemb__src">{where}</span>}
          </button>
        ) : (
          <a className="vemb__poster" href={link} target="_blank" rel="noopener noreferrer">
            <span className="vemb__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
            {title && <span className="vemb__t">{title}</span>}
          </a>
        )}
      </div>
      <figcaption><a className="link vemb__out" href={link} target="_blank" rel="noopener noreferrer">{out} ↗</a></figcaption>
    </figure>
  );
}
