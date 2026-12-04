/**
 * Writes a page per route after `vite build`, and the files that go with
 * them: sitemap.xml, robots.txt and, once there is a publisher id, ads.txt.
 *
 *   node --experimental-strip-types scripts/prerender.ts           after a build, into dist/
 *   node --experimental-strip-types scripts/prerender.ts --public  sitemap and robots into public/
 *
 * The domain is SITE_URL, the AdSense id VITE_ADSENSE_CLIENT_ID and the
 * Search Console token GOOGLE_SITE_VERIFICATION. Without them the defaults
 * are used and the tags stay empty.
 */

import fs from 'node:fs';
import path from 'node:path';
import { siteOrigin, DEFAULT_SITE_URL } from '../src/lib/site-url.ts';
import { adsTxt, prerenderPages, renderPage, robotsTxt, sitemapXml } from './seo/pages.ts';

const root = path.resolve(import.meta.dirname, '..');
const pages = await prerenderPages();

if (process.argv.includes('--public')) {
  // The copies in public/ name the default domain, so they never change with
  // whoever ran the build; the build writes its own over them in dist/.
  const dir = path.join(root, 'public');
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), sitemapXml(pages, DEFAULT_SITE_URL));
  fs.writeFileSync(path.join(dir, 'robots.txt'), robotsTxt(DEFAULT_SITE_URL));
  console.log(`public/sitemap.xml: ${pages.filter((page) => page.index).length} pages`);
} else {
  const dist = path.join(root, 'dist');
  const settings = {
    site: siteOrigin(process.env.SITE_URL),
    adsenseClient: (process.env.VITE_ADSENSE_CLIENT_ID ?? '').trim(),
    siteVerification: (process.env.GOOGLE_SITE_VERIFICATION ?? '').trim(),
  };
  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

  for (const page of pages) {
    // Vercel answers an address with no file of its own with 404.html and a
    // 404 status, so a mistyped link is not indexed as a copy of the home page.
    const file =
      page.path === '/'
        ? path.join(dist, 'index.html')
        : page.path === '/404'
          ? path.join(dist, '404.html')
          : path.join(dist, page.path, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, renderPage(template, page, settings));
  }

  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapXml(pages, settings.site));
  fs.writeFileSync(path.join(dist, 'robots.txt'), robotsTxt(settings.site));
  const ads = adsTxt(settings.adsenseClient);
  if (ads) fs.writeFileSync(path.join(dist, 'ads.txt'), ads);

  console.log(
    `prerendered ${pages.length} pages for ${settings.site}` +
      (ads ? ', with ads.txt' : ', no ads.txt (VITE_ADSENSE_CLIENT_ID is not set)'),
  );
}
