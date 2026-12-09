'use client';
import { useState } from 'react';
import { driveLink, facebookEmbedSrc, facebookVideo, instagramPost, youtubeId } from '@/lib/links';
import { cdnVideo } from '@/lib/cdn';
import { videoCover } from '@/lib/video';

/** One video in the page (Dec 7, 2026, Mohamed: «يظهر بغلافه، وأضغط عليه يشتغل مكانه»): a cover, a big play button,
 *  the title and the length over it; pressing it plays the video right there — nothing opens outside the page.
 *  What plays, best first: an uploaded file (the site's own player, no Drive/Instagram chrome), else the pasted link's
 *  own player (Drive, Instagram, YouTube) inside the same box. The cover: the uploaded cover image, else a frame of the
 *  uploaded video, else YouTube's / Drive's own thumbnail; Instagram gives none, so the brand cover is used until a
 *  cover image is uploaded. `tall` = a 9:16 reel (stories); otherwise 16:9. */
export type VideoProps = { link?: string; file?: string; cover?: string; title?: string; dur?: string; lang: 'ar' | 'en'; tall?: boolean };

export default function VideoEmbed({ link = '', file = '', cover = '', title, dur, lang, tall }: VideoProps) {
  const [on, setOn] = useState(false);
  const [noImg, setNoImg] = useState(false);
  const ig = instagramPost(link);
  const yt = youtubeId(link);
  const fb = facebookVideo(link);
  const dr = driveLink(link);
  const src = file ? '' : ig ? `https://www.instagram.com/${ig.type}/${ig.code}/embed/`
    : fb ? facebookEmbedSrc(fb.url)
    : yt ? `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1`
    : dr && dr.kind !== 'folder' ? `https://drive.google.com/file/d/${dr.id}/preview`
    : '';
  if (!file && !src) return null;
  const poster = noImg ? '' : videoCover(link, file, cover, tall ? 720 : 1280);
  const play = lang === 'ar' ? 'تشغيل الفيديو' : 'Play the video';
  // an Instagram post plays in its own (tall) card: the box grows to fit it once it is playing
  const grow = on && !file && !!ig && !tall;
  return (
    <figure className={'vemb' + (tall ? ' vemb--tall' : '') + (grow ? ' vemb--ig' : '') + (on ? ' is-on' : '')}>
      <div className="vemb__box">
        {on ? (
          file ? (
            <video src={cdnVideo(file)} poster={poster || undefined} controls autoPlay playsInline preload="auto" />
          ) : (
            <iframe src={src} title={title || play} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          )
        ) : (
          <button type="button" className={'vemb__poster' + (poster ? '' : ' vemb__poster--brand')} onClick={() => setOn(true)} aria-label={title ? `${play}: ${title}` : play}>
            {poster && <img src={poster} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setNoImg(true)} />}
            <span className="vemb__shade" aria-hidden="true" />
            <span className="vemb__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
            {dur && <span className="vemb__dur num">{dur}</span>}
            {title && <span className="vemb__t">{title}</span>}
          </button>
        )}
      </div>
    </figure>
  );
}
