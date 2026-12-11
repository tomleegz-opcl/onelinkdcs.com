/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_FORM_ENDPOINT?: string;
  readonly PUBLIC_FORM_ACCESS_KEY?: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
  readonly PUBLIC_WHATSAPP_E164?: string;
  readonly PUBLIC_INTRO_VIDEO_MODE?: string;
  readonly PUBLIC_INTRO_VIDEO_EN?: string;
  readonly PUBLIC_INTRO_VIDEO_YUE?: string;
  readonly PUBLIC_INTRO_VIDEO_CMN?: string;
  readonly PUBLIC_INTRO_POSTER_EN?: string;
  readonly PUBLIC_INTRO_POSTER_YUE?: string;
  readonly PUBLIC_INTRO_POSTER_CMN?: string;
  readonly PUBLIC_INTRO_CAPTIONS_EN?: string;
  readonly PUBLIC_INTRO_CAPTIONS_YUE?: string;
  readonly PUBLIC_INTRO_CAPTIONS_CMN?: string;
  readonly PUBLIC_INTRO_YOUTUBE_EN?: string;
  readonly PUBLIC_INTRO_YOUTUBE_YUE?: string;
  readonly PUBLIC_INTRO_YOUTUBE_CMN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
