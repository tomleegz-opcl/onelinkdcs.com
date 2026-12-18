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
 * FormSubmit endpoint for GitHub Pages (no server functions).
 * Set PUBLIC_FORM_ENDPOINT to a hashed FormSubmit alias when the plain address
 * should be replaced. The default posts to tom@one-link.net.
 */
const defaultFormEndpoint = 'https://formsubmit.co/tom@one-link.net';
export const formEndpoint = import.meta.env.PUBLIC_FORM_ENDPOINT?.trim() || defaultFormEndpoint;

/** Cloudflare Turnstile site key. Empty until the owner creates a widget. */
export const turnstileSiteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? '';

/** Hong Kong office. Display text, the tel: link, and the schema.org number. */
export const officePhone = {
  display: '+852 2138 9377',
  tel: '+85221389377',
  schema: '+852 2138 9377',
} as const;

/** Public profiles. Organization JSON-LD sameAs uses these, in this order. */
export const socialProfiles = {
  linkedin: 'https://www.linkedin.com/company/onelinkdcs/',
  facebook: 'https://www.facebook.com/profile.php?id=61597272434800',
} as const;

export const sameAs = [socialProfiles.linkedin, socialProfiles.facebook] as const;

export type OfficeLocale = 'zh-hk' | 'zh-cn' | 'en';

/** Full office address, one string per locale. */
export const officeAddress: Record<OfficeLocale, string> = {
  'zh-hk': '香港九龍黃大仙新蒲崗六合街8號六合工業大廈7樓F15室',
  'zh-cn': '香港九龙黄大仙新蒲岗六合街8号六合工业大厦7楼F15室',
  en: 'Room F15, 7/F, Luk Hop Industrial Building, 8 Luk Hop Street, San Po Kong, Wong Tai Sin, Kowloon, Hong Kong',
};

/** Warehouse address. Not included in the office PostalAddress used by JSON-LD. */
export const warehouseAddress: Record<OfficeLocale, string> = {
  'zh-hk': '香港新界北區粉嶺樂業路8號豐樂工貿中心',
  'zh-cn': '香港新界北区粉岭乐业路8号丰乐工贸中心',
  en: 'Festigood Centre, 8 Lok Yip Road, Fanling, North District, New Territories, Hong Kong',
};

/** PostalAddress fields for JSON-LD. streetAddress is the English building line. */
export const officePostalAddress = {
  streetAddress: 'Room F15, 7/F, Luk Hop Industrial Building, 8 Luk Hop Street',
  addressLocality: 'San Po Kong, Wong Tai Sin',
  addressRegion: 'Kowloon',
  addressCountry: 'HK',
} as const;

export function officeLocale(code: string): OfficeLocale {
  const key = code.trim().toLowerCase();
  if (key === 'zh-cn' || key === 'zh-hans-cn') return 'zh-cn';
  if (key === 'en' || key.startsWith('en-')) return 'en';
  return 'zh-hk';
}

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
