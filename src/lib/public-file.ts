import { existsSync } from 'node:fs';
import path from 'node:path';

/** True when a root-relative public URL points at a file that exists at build time. */
export function publicAssetExists(urlPath: string): boolean {
  if (!urlPath.startsWith('/') || urlPath.includes('..')) return false;
  return existsSync(path.join(process.cwd(), 'public', urlPath.slice(1)));
}
