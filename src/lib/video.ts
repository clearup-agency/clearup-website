import { driveLink, facebookVideo, instagramPost, youtubeId } from './links';
import { cdnFrame, cdnImage } from './cdn';

/** The cover shown before a video plays: the uploaded cover image, else a frame of the uploaded video, else YouTube's /
 *  Drive's own thumbnail ('' for Instagram, which gives none — the brand cover is used). */
export function videoCover(link = '', file = '', cover = '', w = 1280): string {
  if (cover) return cdnImage(cover, w);
  const f = file ? cdnFrame(file, w) : '';
  if (f) return f;
  const yt = youtubeId(link);
  if (yt) return `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
  const dr = driveLink(link);
  if (dr && dr.kind !== 'folder') return `https://drive.google.com/thumbnail?id=${dr.id}&sz=w${w}`;
  return '';
}

/** Something the page can play: an uploaded file, or an Instagram / Facebook / YouTube / Drive file link. */
export function playable(link = '', file = ''): boolean {
  if (file) return true;
  const dr = driveLink(link);
  return !!(instagramPost(link) || facebookVideo(link) || youtubeId(link) || (dr && dr.kind !== 'folder'));
}
