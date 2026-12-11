import { getRelativeLocaleUrl } from 'astro:i18n';
import { withBase } from '../config';

/** Locale-prefixed path with a trailing slash. `code` is the BCP 47 code (`en`, `zh-HK`). */
export function hrefFor(code: string, path = ''): string {
  const cleaned = path.replace(/^\/+|\/+$/g, '');
  const raw = cleaned ? getRelativeLocaleUrl(code, cleaned) : getRelativeLocaleUrl(code);
  const slashed = !raw || raw === '/' ? '/' : raw.endsWith('/') ? raw : `${raw}/`;
  return slashed.startsWith('/') ? withBase(slashed) : slashed;
}
