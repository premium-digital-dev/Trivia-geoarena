/**
 * The pages the build writes for crawlers.
 *
 * Each route gets its own title, description, canonical link and text, the
 * domain comes from one setting, and the copies in public/ match what the
 * generator writes - so a new page cannot be left out of the sitemap.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DEFAULT_SITE_URL, siteOrigin } from '../src/lib/site-url.ts';
import { QUIZ_CATALOG } from '../src/lib/quizzes.ts';
import {
  adsTxt,
  documentTitle,
  prerenderPages,
  renderPage,
  robotsTxt,
  sitemapXml,
} from '../scripts/seo/pages.ts';

const PUBLIC = join(import.meta.dirname ?? '.', '..', 'public');
const TEMPLATE = readFileSync(join(import.meta.dirname ?? '.', '..', 'index.html'), 'utf8');
const SETTINGS = { site: 'https://example.com', adsenseClient: 'ca-pub-1234567890123456', siteVerification: 'token-123' };

describe('the prerendered pages', async () => {
  const pages = await prerenderPages();

  test('every path is written once', () => {
    const paths = pages.map((page) => page.path);
    assert.equal(new Set(paths).size, paths.length);
  });

  test('every public page has its own title and description', () => {
    const indexed = pages.filter((page) => page.index);
    assert.equal(new Set(indexed.map((page) => page.title)).size, indexed.length);
    assert.equal(new Set(indexed.map((page) => page.description)).size, indexed.length);
  });

  test('every quiz has a page with its questions and none of the answers', async () => {
    for (const info of QUIZ_CATALOG) {
      const page = pages.find((item) => item.path === `/quiz/${info.slug}`);
      assert.ok(page, `no page for /quiz/${info.slug}`);
      const { default: questions } = await info.load();
      for (const question of questions) {
        assert.ok(!page.body.includes(question.explanation), `/quiz/${info.slug} gives away an answer`);
      }
    }
  });

  test('a page carries its own head, the site settings and its text', () => {
    const about = pages.find((page) => page.path === '/about')!;
    const html = renderPage(TEMPLATE, about, SETTINGS);
    assert.match(html, /<title>About Us - USA GeoArena<\/title>/);
    assert.match(html, /<link rel="canonical" href="https:\/\/example\.com\/about" \/>/);
    assert.match(html, /<meta property="og:url" content="https:\/\/example\.com\/about" \/>/);
    assert.match(html, /<meta name="google-adsense-account" content="ca-pub-1234567890123456" \/>/);
    assert.match(html, /<meta name="google-site-verification" content="token-123" \/>/);
    assert.match(html, /<meta name="robots" content="index, follow" \/>/);
    assert.match(html, /<div id="root"><div id="prerender">.*<h1>About Us<\/h1>/s);
    assert.ok(!html.includes(DEFAULT_SITE_URL), 'the default domain is left in the page');
  });

  test('a page behind a sign-in stays out of the index', () => {
    const stats = pages.find((page) => page.path === '/stats')!;
    assert.match(renderPage(TEMPLATE, stats, SETTINGS), /<meta name="robots" content="noindex, follow" \/>/);
    assert.ok(!sitemapXml(pages, SETTINGS.site).includes('/stats<'));
  });

  test('the files in public/ are the generator output', () => {
    // Git may check them out with Windows line endings; the text is what counts.
    const read = (name: string) => readFileSync(join(PUBLIC, name), 'utf8').replace(/\r\n/g, '\n');
    assert.equal(read('sitemap.xml'), sitemapXml(pages, DEFAULT_SITE_URL), 'run npm run seo:public');
    assert.equal(read('robots.txt'), robotsTxt(DEFAULT_SITE_URL), 'run npm run seo:public');
  });
});

describe('the site settings', () => {
  test('the domain loses its trailing slash and falls back to the default', () => {
    assert.equal(siteOrigin('https://example.com/'), 'https://example.com');
    assert.equal(siteOrigin(''), DEFAULT_SITE_URL);
    assert.equal(siteOrigin(undefined), DEFAULT_SITE_URL);
  });

  test('the brand is added to a title once', () => {
    assert.equal(documentTitle('Pro'), 'Pro - USA GeoArena');
    assert.equal(documentTitle('USA GeoArena - Guess the Place'), 'USA GeoArena - Guess the Place');
  });

  test('ads.txt is written only for a real publisher id', () => {
    assert.equal(adsTxt('ca-pub-1234567890123456'), 'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n');
    assert.equal(adsTxt(''), null);
    assert.equal(adsTxt('ca-pub-XXXX'), null);
  });
});
