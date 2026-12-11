/**
 * Supported locales, in switcher order. To add a language, add an entry
 * here and a content folder at src/content/<path>/ (see README). Do not add
 * a locale until its content folder exists — the build checks for it.
 *
 * Traditional Chinese is the default. Prepared for later, not enabled:
 * th, vi, id, ms, en-sg.
 */
export interface LocaleDef {
  /** URL prefix, also the content folder name. */
  path: string;
  /** BCP 47 code passed to Astro i18n helpers. */
  code: string;
  /** Extra codes so browser tags such as zh-Hant-HK still match. */
  codes: readonly string[];
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  /** Short label for the switcher. */
  label: string;
  /** Accessible name for the switcher link. */
  switchLabel: string;
}

export const localeDefs = [
  {
    path: 'zh-hk',
    code: 'zh-HK',
    codes: ['zh-HK', 'zh-Hant-HK'],
    htmlLang: 'zh-HK',
    hreflang: 'zh-HK',
    ogLocale: 'zh_HK',
    label: '繁',
    switchLabel: '繁體中文（香港）',
  },
  {
    path: 'zh-cn',
    code: 'zh-CN',
    codes: ['zh-CN', 'zh-Hans-CN'],
    htmlLang: 'zh-CN',
    hreflang: 'zh-CN',
    ogLocale: 'zh_CN',
    label: '简',
    switchLabel: '简体中文',
  },
  {
    path: 'en',
    code: 'en',
    codes: ['en'],
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_HK',
    label: 'EN',
    switchLabel: 'English',
  },
] as const satisfies readonly LocaleDef[];

export type LocalePath = (typeof localeDefs)[number]['path'];

export const defaultLocalePath: LocalePath = 'zh-hk';

export function isLocalePath(value: string | undefined): value is LocalePath {
  return localeDefs.some((locale) => locale.path === value);
}

export function localeByPath(path: string): LocaleDef | undefined {
  return localeDefs.find((locale) => locale.path === path);
}

export function localeStaticPaths(): { params: { locale: LocalePath } }[] {
  return localeDefs.map((locale) => ({ params: { locale: locale.path } }));
}
