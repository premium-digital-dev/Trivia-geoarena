/**
 * Where the site lives.
 *
 * This is the one place the domain is written down. The pages, the sitemap,
 * the prerendered HTML, the share links and the emails all read it from here,
 * so moving to a new domain is a change to this line - or setting SITE_URL in
 * the environment, which wins over it on the server and in the build.
 *
 * It has no imports and does not touch `import.meta`, so the server bundles
 * and the build scripts can read it as well as the app.
 */
export const DEFAULT_SITE_URL = 'https://geo-arena-six.vercel.app';

/** An origin without the slash at the end, or the default when there is none. */
export function siteOrigin(value: string | undefined | null): string {
  return String(value || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');
}
