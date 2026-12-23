import { activeLocationIds, landingSlugs, serviceSlugs } from '../data/catalog';
import { getDict } from './content';
import { isLocalePath, localeByPath, localeDefs, localeStaticPaths } from './locales';

export function loadLocale(locale: string | undefined) {
  if (!isLocalePath(locale)) {
    throw new Error(`Unknown locale "${locale ?? ''}".`);
  }
  const def = localeByPath(locale);
  if (!def) throw new Error(`Unknown locale "${locale}".`);
  return {
    localePath: locale,
    code: def.code,
    htmlLang: def.htmlLang,
    ogLocale: def.ogLocale,
    dict: getDict(locale),
  };
}

export function localePaths() {
  return localeStaticPaths();
}

export function servicePaths() {
  return localeDefs.flatMap((locale) =>
    serviceSlugs.map((slug) => ({ params: { locale: locale.path, slug } })),
  );
}

export function landingPaths() {
  return localeDefs.flatMap((locale) =>
    landingSlugs.map((slug) => ({ params: { locale: locale.path, slug } })),
  );
}

export function locationPaths() {
  return localeDefs.flatMap((locale) =>
    activeLocationIds.map((slug) => ({ params: { locale: locale.path, slug } })),
  );
}
