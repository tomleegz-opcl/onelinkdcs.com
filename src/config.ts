/** Public site settings. Secrets and live keys stay in the environment, not here. */

import { readSiteEnv } from './site-env.mjs';

const siteEnv = readSiteEnv();

/** Origin only, no path and no trailing slash. Production default: https://www.onelinkdcs.com */
export const siteUrl = siteEnv.siteUrl;
/** Path prefix such as `/onelinkdcs.com`, or empty when the site is served from `/`. */
export const basePath = siteEnv.basePath;
export const deployEnv = siteEnv.deployEnv;
export const isTestDeploy = siteEnv.isTestDeploy;
/** Search engines are allowed only when ALLOW_INDEXING is exactly `true`. */
export const allowIndexing = siteEnv.allowIndexing;
export const siteDomain = new URL(siteUrl).host;

/** Root-relative URL, prefixed when BASE_PATH is set. */
export function withBase(urlPath: string): string {
  if (!urlPath.startsWith('/') || urlPath.startsWith('//')) return urlPath;
  if (!basePath || urlPath === basePath || urlPath.startsWith(`${basePath}/`)) return urlPath;
  return `${basePath}${urlPath}`;
}

/** Absolute URL for canonical, hreflang, Open Graph, and JSON-LD. */
export function absoluteUrl(urlPath = '/'): string {
  const path = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
  return new URL(withBase(path), `${siteUrl}/`).href;
}

/**
 * Third-party form endpoint for GitHub Pages (no server functions).
 * Web3Forms: https://api.web3forms.com/submit plus PUBLIC_FORM_ACCESS_KEY.
 * Formspree: https://formspree.io/f/YOUR_FORM_ID and leave the access key empty.
 */
export const formEndpoint = import.meta.env.PUBLIC_FORM_ENDPOINT?.trim() ?? '';
export const formAccessKey = import.meta.env.PUBLIC_FORM_ACCESS_KEY?.trim() ?? '';

/** Cloudflare Turnstile site key. Empty until the owner creates a widget. */
export const turnstileSiteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? '';

/** Digits only, country code included, no plus sign. Empty shows the [PHONE] placeholder. */
export const whatsappE164 = import.meta.env.PUBLIC_WHATSAPP_E164?.trim() ?? '';

/**
 * Intro film. `file` serves self-hosted MP4s (default). `youtube` swaps in a
 * click-to-load embed and does not request YouTube until the visitor presses play.
 * There is no autoplay.
 */
export type IntroVideoMode = 'file' | 'youtube';
export type IntroTrack = 'en' | 'yue' | 'cmn';

function clean(value: string | undefined, fallback: string): string {
  const next = value?.trim();
  return next ? next : fallback;
}

export const introVideoMode: IntroVideoMode =
  import.meta.env.PUBLIC_INTRO_VIDEO_MODE?.trim() === 'youtube' ? 'youtube' : 'file';

export const introVideos: Record<
  IntroTrack,
  { src: string; poster: string; captions: string; youtubeId: string; duration: string }
> = {
  en: {
    src: clean(import.meta.env.PUBLIC_INTRO_VIDEO_EN, '/videos/intro-en.mp4'),
    poster: clean(import.meta.env.PUBLIC_INTRO_POSTER_EN, '/videos/poster-en.jpg'),
    captions: clean(import.meta.env.PUBLIC_INTRO_CAPTIONS_EN, '/videos/intro-en.vtt'),
    youtubeId: import.meta.env.PUBLIC_INTRO_YOUTUBE_EN?.trim() ?? '',
    duration: 'PT1M3S',
  },
  yue: {
    src: clean(import.meta.env.PUBLIC_INTRO_VIDEO_YUE, '/videos/intro-yue.mp4'),
    poster: clean(import.meta.env.PUBLIC_INTRO_POSTER_YUE, '/videos/poster-yue.jpg'),
    captions: clean(import.meta.env.PUBLIC_INTRO_CAPTIONS_YUE, '/videos/intro-yue.vtt'),
    youtubeId: import.meta.env.PUBLIC_INTRO_YOUTUBE_YUE?.trim() ?? '',
    duration: 'PT1M2S',
  },
  cmn: {
    src: clean(import.meta.env.PUBLIC_INTRO_VIDEO_CMN, '/videos/intro-cmn.mp4'),
    poster: clean(import.meta.env.PUBLIC_INTRO_POSTER_CMN, '/videos/poster-cmn.jpg'),
    captions: clean(import.meta.env.PUBLIC_INTRO_CAPTIONS_CMN, '/videos/intro-cmn.vtt'),
    youtubeId: import.meta.env.PUBLIC_INTRO_YOUTUBE_CMN?.trim() ?? '',
    duration: 'PT1M4S',
  },
};

const youtubeIdPattern = /^[A-Za-z0-9_-]{6,20}$/;

export function safeYoutubeId(id: string): string | null {
  return youtubeIdPattern.test(id) ? id : null;
}

export function whatsappUrl(e164: string): string | null {
  const digits = e164.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}`;
}
