import type { Dict } from '../content/types';
import { localeDefs } from './locales';

const modules = import.meta.glob('../content/*/index.ts', { eager: true }) as Record<
  string,
  { default: Dict }
>;

const dictionaries = new Map<string, Dict>();

for (const [path, mod] of Object.entries(modules)) {
  const match = path.match(/content\/([^/]+)\/index\.ts$/);
  if (match) dictionaries.set(match[1], mod.default);
}

export function getDict(locale: string): Dict {
  const dict = dictionaries.get(locale);
  if (!dict) {
    throw new Error(
      `Missing src/content/${locale}/index.ts. Add that folder when you enable the locale in src/i18n/locales.ts.`,
    );
  }
  return dict;
}

for (const locale of localeDefs) {
  getDict(locale.path);
}
