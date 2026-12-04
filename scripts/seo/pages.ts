/**
 * The pages the build writes out as plain HTML.
 *
 * The site is a single page application: without this, every address served
 * the same index.html with the home page's title, a canonical link to the
 * home page and an empty <div id="root">. A crawler that does not run the
 * scripts - and the AdSense review is one - saw one thin page, a hundred
 * times over.
 *
 * So the build writes a file per public route, with its own title,
 * description, canonical link and the text of the page in the markup. React
 * replaces that markup when it starts, so a visitor sees the same page as
 * before; only what arrives first is different.
 *
 * Everything here is a pure function of the site's own data, so the tests
 * can check it without a build.
 */

import { escapeHtml } from '../../src/lib/html.ts';
import { DEFAULT_SITE_URL } from '../../src/lib/site-url.ts';
import {
  BRAND_NAME,
  FOOTER_LINKS,
  SCORING_PAGE,
  SITE_PAGES,
  type SitePage,
  type SitePageSection,
} from '../../src/lib/site-content.ts';
import { QUIZ_CATALOG, QUIZ_CATEGORIES, loadQuiz, quizImage, type Quiz } from '../../src/lib/quizzes.ts';
import { SPORTS, sportPath } from '../../src/lib/sport-rounds.ts';
import {
  VENUES,
  VENUE_KIND,
  nearbyVenues,
  plainFact,
  venuePlace,
  venueSlug,
  venuesByCountry,
  type Venue,
} from '../../src/lib/venues.ts';

export interface PrerenderPage {
  /** The address, with a leading slash. */
  path: string;
  /** The title before the brand is added, as the page's <Seo> gives it. */
  title: string;
  description: string;
  /** False for the pages behind a sign-in: they stay out of the index. */
  index: boolean;
  /** The text of the page, as HTML for inside <main>. */
  body: string;
  /** The picture a shared link shows, when the page has one of its own. */
  image?: string;
  /** The pages above this one and the page itself, after the home page. */
  breadcrumbs?: { name: string; path: string }[];
  /** More schema.org nodes for the page, beside the ones every page has. */
  schema?: Record<string, unknown>[];
}

const HOW_TO_PLAY = [
  'Read the question - a stadium, a race track, a ballpark or a moment in sporting history.',
  'Click the spot on the map where you think it is.',
  'The closer your guess, the more points you score: up to 100 a question and 1,000 a day.',
];

/** Same rule as the <Seo> component, so the first title is the final one. */
export function documentTitle(title: string): string {
  return title.startsWith(BRAND_NAME) ? title : `${title} - ${BRAND_NAME}`;
}

function link(href: string, label: string): string {
  return `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
}

function list(items: string[]): string {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
}

function paragraphs(items: readonly string[]): string {
  return items.map((text) => `<p>${escapeHtml(text)}</p>`).join('');
}

function section(value: SitePageSection): string {
  let html = '';
  if (value.heading) html += `<h2>${escapeHtml(value.heading)}</h2>`;
  if (value.paragraphs) html += paragraphs(value.paragraphs);
  if (value.bullets) html += list(value.bullets.map((item) => escapeHtml(item)));
  if (value.table) {
    const head = value.table.headers.map((cell) => `<th>${escapeHtml(cell)}</th>`).join('');
    const rows = value.table.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
      .join('');
    html += `<table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`;
  }
  if (value.links) html += list(value.links.map((item) => link(item.href, item.label)));
  return html;
}

function infoPage(page: SitePage): PrerenderPage {
  return {
    path: `/${page.path}`,
    title: page.title,
    description: page.lede,
    index: true,
    body:
      `<h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.lede)}</p>` +
      page.sections.map(section).join('') +
      `<p><small>Last updated ${escapeHtml(page.updated)}</small></p>`,
  };
}

function quizLinks(quizzes: readonly { slug: string; title: string; description: string }[]): string {
  return list(
    quizzes.map((quiz) => `${link(`/quiz/${quiz.slug}`, quiz.title)} - ${escapeHtml(quiz.description)}`),
  );
}

function quizPage(quiz: Quiz): PrerenderPage {
  const others = QUIZ_CATALOG.filter((item) => item.category === quiz.category && item.slug !== quiz.slug);
  return {
    path: `/quiz/${quiz.slug}`,
    title: `${quiz.title} Quiz`,
    description: `${quiz.description} Ten questions, four options, 1,000 points.`,
    index: true,
    image: quizImage(quiz.coverImageId)?.url,
    breadcrumbs: [
      { name: 'Quizzes', path: '/quiz' },
      { name: quiz.title, path: `/quiz/${quiz.slug}` },
    ],
    // The questions without their answers: the text a player reads before
    // choosing, and the reason anyone searches for the quiz.
    body:
      `<h1>${escapeHtml(quiz.title)} Quiz</h1>` +
      `<p>${escapeHtml(quiz.description)}</p>` +
      `<p>${quiz.questions.length} questions, four options each and 30 seconds on the clock. ` +
      `Every right answer is worth 100 points.</p>` +
      `<h2>The questions</h2>` +
      `<ol>${quiz.questions.map((question) => `<li>${escapeHtml(question.question)}</li>`).join('')}</ol>` +
      `<p>${link(`/quiz/${quiz.slug}`, `Play the ${quiz.title} quiz`)}</p>` +
      (others.length > 0 ? `<h2>More ${escapeHtml(quiz.category.toLowerCase())} quizzes</h2>${quizLinks(others)}` : '') +
      `<p>${link('/quiz', 'All sports trivia quizzes')}</p>`,
  };
}

function quizIndex(): PrerenderPage {
  const groups = QUIZ_CATEGORIES.map((category) => {
    const quizzes = QUIZ_CATALOG.filter((quiz) => quiz.category === category);
    return quizzes.length > 0 ? `<h2>${escapeHtml(category)}</h2>${quizLinks(quizzes)}` : '';
  }).join('');
  return {
    path: '/quiz',
    title: 'Sports Trivia Quizzes',
    description:
      'Ten-question sports trivia quizzes about America’s famous stadiums, arenas and moments. Four options, one right answer, 1,000 points to win.',
    index: true,
    breadcrumbs: [{ name: 'Quizzes', path: '/quiz' }],
    schema: [itemList('Sports trivia quizzes', QUIZ_CATALOG.map((quiz) => ({ name: quiz.title, path: `/quiz/${quiz.slug}` })))],
    body:
      `<h1>Sports Trivia Quizzes</h1>` +
      `<p>${QUIZ_CATALOG.length} quizzes about the stadiums, the records and the moments of sport. ` +
      `Each has ten questions with four options, and every right answer is worth 100 points.</p>` +
      groups,
  };
}

function home(): PrerenderPage {
  return {
    path: '/',
    title: 'USA GeoArena - Guess the Place',
    description:
      'Ten daily questions about NFL, MLB, NBA and NHL stadiums, iconic race tracks and legendary American moments. Click the map, get closer, score up to 1,000 points a day.',
    index: true,
    body:
      `<h1>${escapeHtml(BRAND_NAME)} - Guess the Place</h1>` +
      `<p>A daily geography game about American sport. Ten questions about NFL, MLB, NBA and NHL stadiums, ` +
      `race tracks and legendary moments - the same ten for everyone, every day.</p>` +
      `<h2>How to play</h2><ol>${HOW_TO_PLAY.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>` +
      `<h2>Ways to play</h2>` +
      list([
        `${link('/daily', 'The daily USA challenge')} - ten American questions on the map of the United States.`,
        `${link('/world', 'The world round')} - Formula 1 circuits, football grounds and Olympic venues around the globe.`,
        ...SPORTS.map((sport) => `${link(sportPath(sport.id), `${sport.name} round`)} - ten ${escapeHtml(sport.name.toLowerCase())} venues.`),
        `${link('/quiz', 'Sports trivia quizzes')} - ${QUIZ_CATALOG.length} quizzes with four options and one right answer.`,
        `${link('/create', 'Make your own round')} - pick the venues and send the round to your friends.`,
        `${link('/venues', 'Venue guides')} - the ${VENUES.length} stadiums, tracks and places the game asks about.`,
      ]) +
      `<h2>New quizzes</h2>` +
      quizLinks(QUIZ_CATALOG.slice(-6).reverse()) +
      `<p>${link('/scoring', 'How scoring works')} · ${link('/about', 'About us')} · ${link('/editorial', 'How the questions are written')}</p>`,
  };
}

function roundPage(path: string, title: string, description: string, intro: string): PrerenderPage {
  return {
    path,
    title,
    description,
    index: true,
    body:
      `<h1>${escapeHtml(title)}</h1><p>${escapeHtml(intro)}</p>` +
      `<h2>How it works</h2>` +
      paragraphs(SCORING_PAGE.sections[0]?.paragraphs ?? []) +
      `<p>${link('/scoring', 'The full scoring rules')}</p>`,
  };
}

function plainPage(path: string, title: string, description: string, extra: string[] = []): PrerenderPage {
  return {
    path,
    title,
    description,
    index: true,
    body: `<h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${paragraphs(extra)}`,
  };
}

/** A page behind a sign-in: its own title, but kept out of the index. */
function privatePage(path: string, title: string, description: string): PrerenderPage {
  return {
    path,
    title,
    description,
    index: false,
    body: `<h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p><p>Sign in to see this page.</p>`,
  };
}

/** A list of links for search engines, in the order the page shows them. */
function itemList(name: string, items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.path,
    })),
  };
}

/** Shortens a sentence to a description, at a word. */
function clip(text: string, length = 155): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length - 1).replace(/\s+\S*$/, '')}…`;
}

function countryAnchor(country: string): string {
  return `/venues#${venueSlug(country)}`;
}

/** Where a venue is played: the USA round for American places, the world round for the rest. */
function venueRound(venue: Venue): { path: string; label: string } {
  return venue.country === 'United States'
    ? { path: '/daily', label: 'Play the daily USA challenge' }
    : { path: '/world', label: 'Play the world round' };
}

function venuePage(venue: Venue): PrerenderPage {
  const kind = VENUE_KIND[venue.category];
  const facts = venue.facts.map(plainFact).filter(Boolean);
  const where = venuePlace(venue);
  const round = venueRound(venue);
  const image = venue.image;
  return {
    path: `/venues/${venue.slug}`,
    title: `${venue.name} - ${kind} Guide`,
    description: clip(`${venue.name}, ${venue.country}. ${facts[0] ?? ''}`.trim()),
    index: true,
    image: image?.url,
    breadcrumbs: [
      { name: 'Venues', path: '/venues' },
      { name: venue.name, path: `/venues/${venue.slug}` },
    ],
    schema: [
      {
        '@type': venue.category === 'stadium' || venue.category === 'club' ? 'StadiumOrArena' : 'Place',
        name: venue.name,
        address: { '@type': 'PostalAddress', addressCountry: venue.country },
        geo: { '@type': 'GeoCoordinates', latitude: venue.lat, longitude: venue.lng },
        ...(image ? { image: image.url } : {}),
      },
    ],
    body:
      `<p class="eyebrow">${escapeHtml(kind)} · ${link(countryAnchor(venue.country), venue.country)}</p>` +
      `<h1>${escapeHtml(venue.name)}</h1>` +
      `<p>${escapeHtml(where)}</p>` +
      (image
        ? `<figure><img src="${escapeHtml(image.url)}" alt="${escapeHtml(image.alt)}" loading="lazy" />` +
          `<figcaption>Photo: ${image.creditUrl ? link(image.creditUrl, image.credit) : escapeHtml(image.credit)}` +
          `${image.illustrative ? ' (illustrative)' : ''}</figcaption></figure>`
        : '') +
      (facts.length > 0 ? `<h2>Facts</h2>${list(facts.map((fact) => escapeHtml(fact)))}` : '') +
      `<h2>What the game asks</h2>` +
      list(venue.questions.map((question) => escapeHtml(question))) +
      `<p>${link(round.path, round.label)} and find it on the map.</p>` +
      `<h2>Nearby venues</h2>` +
      list(
        nearbyVenues(venue).map(
          (item) => `${link(`/venues/${item.venue.slug}`, item.venue.name)} - ${item.km.toLocaleString('en-US')} km away`,
        ),
      ) +
      `<p>${link('/venues', 'All venue guides')}</p>`,
  };
}

function venueIndex(): PrerenderPage {
  const groups = venuesByCountry();
  return {
    path: '/venues',
    title: 'Venue Guides',
    description: `Guides to the ${VENUES.length} stadiums, race tracks, ballparks and historic places in USA GeoArena: where they are, what happened there and what the game asks.`,
    index: true,
    breadcrumbs: [{ name: 'Venues', path: '/venues' }],
    schema: [itemList('Venue guides', VENUES.map((venue) => ({ name: venue.name, path: `/venues/${venue.slug}` })))],
    body:
      `<h1>Venue Guides</h1>` +
      `<p>Every place the game asks about, with its facts, its photograph and the venues nearby - ` +
      `${VENUES.length} guides in ${groups.length} countries.</p>` +
      groups
        .map(
          (group) =>
            `<h2 id="${venueSlug(group.country)}">${escapeHtml(group.country)}</h2>` +
            list(group.venues.map((venue) => link(`/venues/${venue.slug}`, venue.name))),
        )
        .join(''),
  };
}

function notFoundPage(): PrerenderPage {
  return {
    path: '/404',
    title: 'Page not found',
    description: 'There is no page at this address. It may have moved, or the link may be wrong.',
    index: false,
    body:
      `<h1>Page not found</h1>` +
      `<p>There is no page at this address. It may have moved, or the link may be wrong.</p>` +
      list([
        link('/', 'Back to the home page'),
        link('/daily', 'Play today’s round'),
        link('/quiz', 'Sports trivia quizzes'),
        link('/venues', 'Venue guides'),
      ]),
  };
}

/** Every page the build writes, the public ones first. */
export async function prerenderPages(): Promise<PrerenderPage[]> {
  const quizzes = (await Promise.all(QUIZ_CATALOG.map((quiz) => loadQuiz(quiz.slug)))).filter(
    (quiz): quiz is Quiz => Boolean(quiz),
  );

  return [
    home(),
    roundPage(
      '/daily',
      'United States Challenge',
      'Ten American questions, the same for everyone playing the USA round. Click the map, get as close to the answer as you can and score up to 1,000 points a day.',
      'Ten questions about American stadiums, ballparks, arenas, race tracks and the moments that made them famous. Everyone gets the same ten questions on the same day, and a new round starts at midnight.',
    ),
    roundPage(
      '/world',
      'World Challenge',
      'Ten questions about stadiums, Olympic games, world records and racing circuits. Click the map, get as close to the answer as you can and score up to 1,000 points a day.',
      'The same game on a map of the whole world: Formula 1 circuits, football grounds, Olympic venues and world records. It has its own ten questions each day and its own scores.',
    ),
    ...SPORTS.map((sport) =>
      roundPage(
        sportPath(sport.id),
        `${sport.name} round`,
        `Ten ${sport.name.toLowerCase()} venues a day. Can you find them on the map?`,
        `A daily round of ten ${sport.name.toLowerCase()} questions only - the venues, the tracks and the moments of one sport.`,
      ),
    ),
    quizIndex(),
    ...quizzes.map(quizPage),
    plainPage(
      '/create',
      'Make your own round',
      'Pick the stadiums and venues yourself, play them and send the round to your friends - or start a private tournament for your group.',
      ['Choose up to ten places, play the round yourself and share the link. Whoever opens it plays the same places and sees your score to beat.'],
    ),
    plainPage(
      '/pro',
      'Pro',
      'USA GeoArena Pro removes the advertising and adds a daily round for every sport - NFL, MLB, NBA, NHL, soccer and racing.',
    ),
    plainPage(
      '/for-newsletters',
      'For newsletters',
      'Put a daily geography round in your newsletter or on your site, under your own name, with numbers you can show your sponsors.',
    ),
    infoPage(SCORING_PAGE),
    ...SITE_PAGES.map(infoPage),
    venueIndex(),
    ...VENUES.map(venuePage),
    plainPage(
      '/archive',
      'Archive',
      'Every USA GeoArena round of the last thirty days, with the place behind each one. Sign in to replay a day and beat the score you set.',
      [
        'Each day has its own ten questions. The archive shows the days you missed and the ones you played, with a photo of the first place in each round.',
        'Replaying a day is free with an account: the questions are the same, the clock is the same, and your new score sits next to the old one.',
      ],
    ),
    plainPage(
      '/leaderboard',
      'Leaderboard',
      'The best USA GeoArena scores of the day and the week, and your own best rounds ranked by score.',
      [
        'The leaderboard ranks everyone who played the daily USA challenge by their score out of 1,000.',
        'Your own best rounds are kept on this device, so you can see how close you came on every day you played.',
      ],
    ),
    privatePage('/stats', 'Your Game Stats', 'Your USA GeoArena statistics: total score, best round, average distance, perfect guesses, current streak and level.'),
    privatePage('/achievements', 'Badges', 'Every USA GeoArena badge, from a perfect round and a perfect guess to a thirty day streak - and how close you are to unlocking each one.'),
    privatePage('/review', 'Review your missed questions', 'Try again the questions you got wrong in your last round.'),
    privatePage('/battle', 'Battle Mode', 'Three rounds against a rival, played against the clock. The same ten questions, scored the same way - but the fastest answer wins the round.'),
    privatePage('/submit', 'Send in a question', 'Know a stadium USA GeoArena has missed, or found a venue in the wrong place? Send in a question and help the next round.'),
    notFoundPage(),
  ];
}

/* ------------------------------------------------------------------ *
 * The HTML file
 * ------------------------------------------------------------------ */

export interface SiteSettings {
  /** The origin, without a slash at the end. */
  site: string;
  /** "ca-pub-…", or empty before AdSense has approved the site. */
  adsenseClient: string;
  /** The token from Search Console, or empty. */
  siteVerification: string;
}

const NAV = [
  { to: '/daily', label: 'Daily' },
  { to: '/world', label: 'World' },
  { to: '/quiz', label: 'Quizzes' },
  { to: '/create', label: 'Make a round' },
  { to: '/pro', label: 'Pro' },
];

/**
 * The app's colours, type and header for the text until the app takes over,
 * so the page does not flash from a plain document to the designed one.
 */
const STYLE =
  '<style>' +
  'body{margin:0;background:hsl(30 14% 97.5%)}' +
  '#prerender{--fg:hsl(220 15% 20%);--muted:hsl(220 9% 46%);--card:#fff;--line:#ffedd5;--accent:#ff4655;' +
  'min-height:100vh;display:flex;flex-direction:column;font-family:Outfit,system-ui,sans-serif;color:var(--fg);line-height:1.65}' +
  '#prerender a{color:var(--accent);text-decoration:none;font-weight:600}#prerender a:hover{text-decoration:underline}' +
  '#prerender header{position:sticky;top:0;z-index:10;display:flex;flex-wrap:wrap;align-items:center;gap:.25rem .5rem;' +
  'min-height:4rem;padding:0 max(1rem,calc(50% - 38rem));background:hsl(30 14% 97.5% / .92);border-bottom:1px solid var(--line);backdrop-filter:blur(8px)}' +
  '#prerender header a{color:var(--fg);font-size:.9rem;padding:.35rem .8rem;border-radius:999px}' +
  '#prerender header a:first-child{font-size:17px;font-weight:800;margin-right:auto;padding-left:0}' +
  '#prerender main{flex:1;width:100%;max-width:48rem;box-sizing:border-box;margin:2rem auto;padding:2rem clamp(1rem,4vw,2.5rem);' +
  'background:var(--card);border:2px solid hsl(356 100% 64% / .2);border-radius:1.5rem;box-shadow:0 20px 40px -20px rgb(0 0 0 / .15)}' +
  '#prerender h1{font-size:clamp(2rem,5vw,2.75rem);line-height:1.15;font-weight:800;margin:0 0 .75rem}' +
  '#prerender h2{font-size:1.35rem;font-weight:700;margin:2rem 0 .5rem}' +
  '#prerender .eyebrow{margin:0 0 .25rem;font-size:.8rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}' +
  '#prerender ul,#prerender ol{padding-left:1.25rem}#prerender li{margin:.3rem 0}' +
  '#prerender figure{margin:1.25rem 0}#prerender img{width:100%;height:auto;border-radius:1rem;display:block}' +
  '#prerender figcaption,#prerender small{font-size:.8rem;color:var(--muted)}' +
  '#prerender table{border-collapse:collapse;width:100%}#prerender td,#prerender th{border:1px solid var(--line);padding:.4rem .6rem;text-align:left}' +
  '#prerender footer{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;justify-content:center;padding:1.5rem 1rem 2rem;font-size:.85rem;color:var(--muted)}' +
  '#prerender footer a{color:var(--muted);font-weight:500}' +
  '@media (prefers-color-scheme:dark){body{background:hsl(240 6% 4%)}' +
  '#prerender{--fg:hsl(0 0% 96%);--muted:hsl(240 5% 65%);--card:hsl(240 5% 8%);--line:hsl(240 4% 16%)}' +
  '#prerender header{background:hsl(240 6% 4% / .92)}}' +
  '</style>';

/** The structured data every page carries, and the page's own on top. */
function structuredData(page: PrerenderPage, site: string): string {
  const absolute = (path: string) => `${site}${path === '/' ? '/' : path}`;
  const crumbs = [{ name: 'Home', path: '/' }, ...(page.breadcrumbs ?? [])];
  const nodes: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${site}/#organization`,
      name: BRAND_NAME,
      url: `${site}/`,
      logo: `${site}/icons/icon-512.png`,
    },
    {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      name: BRAND_NAME,
      url: `${site}/`,
      publisher: { '@id': `${site}/#organization` },
    },
  ];
  if (crumbs.length > 1) {
    nodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absolute(crumb.path),
      })),
    });
  }
  for (const node of page.schema ?? []) {
    // The lists name their pages by path; search engines want the whole address.
    const list = node.itemListElement;
    nodes.push(
      Array.isArray(list)
        ? { ...node, itemListElement: list.map((item: { url: string }) => ({ ...item, url: absolute(item.url) })) }
        : node,
    );
  }
  // "<" would let a name close the script tag early.
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

function setMeta(html: string, attribute: 'name' | 'property', key: string, value: string): string {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/?>`);
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

/** The built index.html with one page's head and text put in. */
export function renderPage(template: string, page: PrerenderPage, settings: SiteSettings): string {
  const url = `${settings.site}${page.path === '/' ? '/' : page.path}`;
  const title = documentTitle(page.title);

  // The template names the default domain in its image and link tags.
  let html = template.split(DEFAULT_SITE_URL).join(settings.site);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', page.description);
  html = setMeta(html, 'name', 'robots', page.index ? 'index, follow' : 'noindex, follow');
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${escapeHtml(url)}" />`);
  html = setMeta(html, 'name', 'google-adsense-account', settings.adsenseClient);
  html = setMeta(html, 'name', 'google-site-verification', settings.siteVerification);
  if (page.image) {
    // The template's size belongs to its own 1200x630 picture, not this one.
    html = html.replace(/\s*<meta property="og:image:(width|height)" content="[^"]*"\s*\/?>/g, '');
    html = setMeta(html, 'property', 'og:image', page.image);
    html = setMeta(html, 'name', 'twitter:image', page.image);
  }
  html = html.replace('</head>', `  ${STYLE}\n    ${structuredData(page, settings.site)}\n  </head>`);

  const header = `<header>${link('/', BRAND_NAME)}${NAV.map((item) => link(item.to, item.label)).join('')}</header>`;
  const footer =
    `<footer>${FOOTER_LINKS.map((item) => link(item.to, item.label)).join('')}` +
    `<span>© ${new Date().getFullYear()} ${escapeHtml(BRAND_NAME)}</span></footer>`;
  const content = `<div id="prerender">${header}<main>${page.body}</main>${footer}</div>`;
  return html.replace(/<div id="root">\s*<\/div>/, `<div id="root">${content}</div>`);
}

/* ------------------------------------------------------------------ *
 * The files next to the pages
 * ------------------------------------------------------------------ */

export function sitemapXml(pages: readonly PrerenderPage[], site: string): string {
  const urls = pages
    .filter((page) => page.index)
    .map((page) => `  <url><loc>${escapeHtml(`${site}${page.path}`)}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(site: string): string {
  // AdSense reads the pages as Mediapartners-Google; it has to be let in
  // everywhere the ads may show, so nothing is closed off.
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${site}/sitemap.xml`, ''].join('\n');
}

/** The line Google asks for, or null before there is a publisher id. */
export function adsTxt(client: string): string | null {
  const publisher = client.trim().replace(/^ca-/, '');
  if (!/^pub-\d{10,20}$/.test(publisher)) return null;
  return `google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`;
}
