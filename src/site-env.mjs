/** Build settings shared by astro.config.mjs and the pages. Defaults are the production site. */

const PRODUCTION_SITE = 'https://www.onelinkdcs.com';

function filled(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : '';
}

export function readSiteEnv(env = process.env) {
  const siteUrl = filled(env.SITE_URL).replace(/\/+$/, '') || PRODUCTION_SITE;
  let basePath = filled(env.BASE_PATH);
  if (basePath === '/') basePath = '';
  if (basePath) {
    if (!basePath.startsWith('/')) basePath = `/${basePath}`;
    basePath = basePath.replace(/\/+$/, '');
  }
  const deployEnv = filled(env.DEPLOY_ENV) || 'production';
  // Indexing stays off unless ALLOW_INDEXING is exactly "true".
  const allowIndexing = filled(env.ALLOW_INDEXING).toLowerCase() === 'true';
  return {
    siteUrl,
    basePath,
    deployEnv,
    isTestDeploy: deployEnv === 'test',
    allowIndexing,
  };
}
