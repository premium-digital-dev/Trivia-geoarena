/**
 * Partner rounds: the daily round under a newsletter's own name.
 *
 * One route does everything a partner needs, because the plan the site runs
 * on allows only so many functions:
 *
 *   POST {partner, player, day, region, event}   counts one device opening or
 *                                                finishing the round
 *   POST {action: 'claim', partner}              hands out the key to the
 *                                                partner's report, once
 *   GET  ?partner=slug  (x-partner-key header)   the partner's numbers
 *   GET  ?partner=slug&format=email              the mail snippet of today's
 *                                                first question
 *   GET  ?partner=slug&format=rss                the last week of snippets as
 *                                                a feed, for RSS-to-email
 *
 * `region` is `usa`, `world` or a sport (see lib/sport-rounds). Only a device
 * hash is stored, the same one the leaderboard already uses, and only the
 * hash of a report key.
 */

import {
  clientKey,
  cleanHash,
  isBackendConfigured,
  json,
  notConfigured,
  rateLimit,
  supabase,
} from './_lib/backend.ts';
import { isDayKey } from './_lib/round.ts';
import { hasStarted } from './_lib/daily-rounds.ts';
import { firstQuestion, siteUrl, todayKey } from './_lib/daily-email.ts';
import { buildPartnerEmail, cleanPartnerRound, partnerRoundUrl, type PartnerRound } from '../newsletter/partner.ts';
import { cleanSlug, parsePartner, type Partner } from '../src/lib/partners.ts';
import { getSport, getSportRoundForDay, isSportId } from '../src/lib/sport-rounds.ts';
import { addDays } from '../src/lib/date-utils.ts';
import { escapeHtml } from '../src/lib/html.ts';
import { universal } from './_lib/node-adapter.ts';

const EVENTS = new Set(['open', 'finish']);
/** How many days the feed goes back. */
const FEED_DAYS = 7;

/** The first question of a round on a day. */
async function roundQuestion(day: string, round: PartnerRound) {
  if (isSportId(round)) return getSportRoundForDay(day, round)[0] ?? null;
  return (await firstQuestion(day, round))?.question ?? null;
}

async function card(partner: Partner, day: string, round: PartnerRound, medium?: string) {
  const question = await roundQuestion(day, round);
  if (!question) return null;
  const { html } = buildPartnerEmail({
    partner,
    site: siteUrl(),
    day,
    region: round,
    question: question.text,
    image: question.image,
  });
  return { question, html, link: partnerRoundUrl({ partner, site: siteUrl(), day, region: round, medium }) };
}

async function emailSnippet(url: URL): Promise<Response> {
  const partner = parsePartner(url.searchParams);
  if (!partner) return json({ error: 'Say which partner the snippet is for.' }, 400);
  const region = cleanPartnerRound(url.searchParams.get('region'));
  const dayParam = url.searchParams.get('day');
  const day = isDayKey(dayParam) ? dayParam : todayKey();
  // A day that has not started anywhere yet stays secret, as on /api/daily.
  if (!hasStarted(day)) return json({ error: 'That round has not started yet.' }, 404);

  const made = await card(partner, day, region);
  if (!made) return json({ error: 'There is no round for that day yet.' }, 404);
  return json({ day, region, link: made.link, html: made.html });
}

/** Text that is safe inside a CDATA section. */
function cdata(text: string): string {
  return `<![CDATA[${text.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
}

/**
 * The last week of cards as an RSS feed.
 *
 * Beehiiv, Mailchimp and most newsletter tools can send a feed's newest item
 * on a schedule, so a partner sets the feed once and the card is in every
 * morning's email without anybody pasting it.
 */
async function feed(url: URL): Promise<Response> {
  const partner = parsePartner(url.searchParams);
  if (!partner) return json({ error: 'Say which partner the feed is for.' }, 400);
  const region = cleanPartnerRound(url.searchParams.get('region'));
  // The newest item is the site's own day, the one the daily email is for.
  const newest = todayKey();

  const items: string[] = [];
  for (let back = 0; back < FEED_DAYS; back++) {
    const day = addDays(newest, -back);
    const made = await card(partner, day, region, 'rss');
    if (!made) continue;
    items.push(`<item>
<title>${escapeHtml(made.question.text)}</title>
<link>${escapeHtml(made.link)}</link>
<guid isPermaLink="false">${escapeHtml(`${partner.slug}-${region}-${day}`)}</guid>
<pubDate>${new Date(`${day}T06:00:00Z`).toUTCString()}</pubDate>
<description>${cdata(made.html)}</description>
</item>`);
  }

  const roundTitle = isSportId(region) ? `${getSport(region).name} round` : 'geography round';
  const self = `${siteUrl()}/api/partner?${url.searchParams.toString()}`;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeHtml(`${partner.name} · daily ${roundTitle}`)}</title>
<link>${escapeHtml(partnerRoundUrl({ partner, site: siteUrl(), day: newest, region, medium: 'rss' }))}</link>
<atom:link href="${escapeHtml(self)}" rel="self" type="application/rss+xml" />
<description>${escapeHtml(`Today's question of the ${roundTitle}, powered by USA GeoArena.`)}</description>
<language>en-us</language>
${items.join('\n')}
</channel>
</rss>`;

  return new Response(body, {
    status: 200,
    headers: {
      'content-type': 'application/rss+xml; charset=utf-8',
      // Feed readers poll often; the cards change once a day.
      'cache-control': 'public, s-maxage=1800, stale-while-revalidate=3600',
      'access-control-allow-origin': '*',
    },
  });
}

async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** A new report key: 24 random bytes, written so it fits in an address. */
function newKey(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Hands out the key to a partner's report.
 *
 * The first one to ask for a short name gets it, and only once: the key is
 * shown to them and never again. A short name that is taken is refused, so
 * nobody can take over another newsletter's report.
 */
async function claim(request: Request, body: Record<string, unknown>): Promise<Response> {
  if (!isBackendConfigured()) return notConfigured('Partner reports');
  if (!rateLimit(`claim:${clientKey(request)}`, 5, 60 * 60_000)) {
    return json({ error: 'Too many tries. Wait an hour.' }, 429);
  }
  const partner = cleanSlug(body.partner);
  if (!partner) return json({ error: 'Say which partner the report is for.' }, 400);

  const key = newKey();
  const response = await supabase('/rest/v1/partner_keys', {
    method: 'POST',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({ partner, key_hash: await sha256(key) }),
  });
  if (response.status === 409) {
    return json({ error: 'That short name is taken. Pick another one, or write to us if it is yours.' }, 409);
  }
  if (!response.ok) return json({ error: 'The key could not be made.' }, 502);
  return json({ partner, key });
}

/** True when `key` opens the partner's report; null when it has no key yet. */
async function keyMatches(partner: string, key: string): Promise<boolean | null> {
  const response = await supabase(
    `/rest/v1/partner_keys?partner=eq.${encodeURIComponent(partner)}&select=key_hash`,
  );
  if (!response.ok) return false;
  const rows = (await response.json()) as { key_hash: string }[];
  if (rows.length === 0) return null;
  return Boolean(key) && rows[0].key_hash === (await sha256(key));
}

async function stats(request: Request, slug: string): Promise<Response> {
  if (!isBackendConfigured()) return notConfigured('Partner reports');
  const key = (request.headers.get('x-partner-key') ?? '').slice(0, 100);
  // Guessing keys gets nowhere, but it should not get far either.
  if (!rateLimit(`report:${clientKey(request)}`, 30, 60_000)) {
    return json({ error: 'Too many tries. Wait a moment.' }, 429);
  }
  const matches = await keyMatches(slug, key);
  if (matches === null) {
    return json({ configured: true, partner: slug, claimed: false, error: 'This report has no key yet.' }, 403);
  }
  if (!matches) {
    return json({ configured: true, partner: slug, claimed: true, error: 'The key does not open this report.' }, 403);
  }

  const response = await supabase('/rest/v1/rpc/partner_stats', {
    method: 'POST',
    body: JSON.stringify({ p_partner: slug, p_days: 14 }),
  });
  if (!response.ok) {
    return json({ configured: true, partner: slug, error: 'The numbers could not be read.' }, 502);
  }
  const numbers = (await response.json()) as Record<string, unknown>;
  return json({ configured: true, partner: slug, ...numbers });
}

async function record(request: Request, body: Record<string, unknown>): Promise<Response> {
  if (!isBackendConfigured()) return notConfigured('Partner reports');
  // Two events a round; sixty a minute leaves room for a busy household.
  if (!rateLimit(clientKey(request), 60, 60_000)) {
    return json({ error: 'Too many events. Wait a moment.' }, 429);
  }

  const partner = cleanSlug(body.partner);
  const player = cleanHash(body.player);
  const day = body.day;
  const region = cleanPartnerRound(body.region);
  const event = String(body.event ?? '');
  if (!partner || !player || !isDayKey(day) || !EVENTS.has(event)) {
    return json({ error: 'The event is missing something.' }, 400);
  }

  // The same device opening the same round twice is still one open.
  const response = await supabase(
    '/rest/v1/partner_events?on_conflict=partner,player_hash,day_key,region,event',
    {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({ partner, player_hash: player, day_key: day, region, event }),
    },
  );
  if (!response.ok) return json({ error: 'The event could not be saved.' }, 502);
  return json({ ok: true });
}

async function post(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: 'The request could not be read.' }, 400);
  }
  return body.action === 'claim' ? claim(request, body) : record(request, body);
}

async function handler(request: Request) {
  if (request.method === 'OPTIONS') return json({}, 204);
  if (request.method === 'POST') return post(request);
  if (request.method !== 'GET') return json({ error: 'Use GET or POST.' }, 405);

  const url = new URL(request.url);
  const format = url.searchParams.get('format');
  if (format === 'email') return emailSnippet(url);
  if (format === 'rss') return feed(url);

  const slug = cleanSlug(url.searchParams.get('partner'));
  if (!slug) return json({ error: 'Say which partner the numbers are for.' }, 400);
  return stats(request, slug);
}

export default universal(handler);
