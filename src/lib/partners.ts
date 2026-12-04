/**
 * Partner rounds: the daily round under another publisher's name.
 *
 * A newsletter or a local paper links to the round, or puts it in an iframe,
 * with its own name and colour in the address:
 *
 *   /daily?partner=the-morning-pitch&brand=The%20Morning%20Pitch&color=%230f766e&embed=1
 *
 * Nothing is signed up for and nothing is stored about the partner on the
 * server; the address is the whole set-up. The partner is kept for the rest of
 * the visit, so moving from the round to the results and back keeps the name.
 * When a partner is set, each device that opens and finishes the round is
 * counted for it, which is what the partner's report shows.
 *
 * The file imports nothing, so the server can use the same cleaning rules.
 */

export interface Partner {
  /** Short address-safe name, such as `the-morning-pitch`. */
  slug: string;
  /** The name players see. */
  name: string;
  /** The partner's colour, as `#rrggbb`. */
  color: string;
  /** An https address of the partner's logo, if they gave one. */
  logo?: string;
}

/** The colour used when the partner did not give one. */
export const DEFAULT_PARTNER_COLOR = '#F4494F';

/**
 * Where the partner of the visit is kept.
 *
 * A same-origin iframe shares the session storage of the tab around it, so
 * the preview on the For newsletters page would brand the whole tab. A frame
 * therefore keeps its partner under a key of its own.
 */
function storageKey(name: 'partner' | 'embed'): string {
  let framed = false;
  try {
    framed = typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    framed = true; // A cross-origin parent cannot even be compared.
  }
  return `geoarena:${name}${framed ? ':frame' : ''}`;
}

/** A slug: lower-case letters, digits and single dashes, at most 40 long. */
export function cleanSlug(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
    .replace(/-$/, '');
}

/** A colour written as #rgb or #rrggbb, always returned as #rrggbb. */
export function cleanColor(value: unknown): string {
  if (typeof value !== 'string') return DEFAULT_PARTNER_COLOR;
  const hex = value.trim().replace(/^#/, '');
  if (/^[0-9a-f]{6}$/i.test(hex)) return `#${hex.toLowerCase()}`;
  if (/^[0-9a-f]{3}$/i.test(hex)) {
    return `#${hex
      .split('')
      .map((digit) => digit + digit)
      .join('')
      .toLowerCase()}`;
  }
  return DEFAULT_PARTNER_COLOR;
}

/** A logo address, only when it is https; anything else could be a script. */
export function cleanLogo(value: unknown): string | undefined {
  if (typeof value !== 'string' || value.length > 500) return undefined;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

/** The name shown to players, with anything odd taken out. */
export function cleanName(value: unknown, fallback: string): string {
  const name = typeof value === 'string'
    ? value.replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60)
    : '';
  return name || fallback;
}

/** A slug turned back into words, for a partner who gave no name. */
function nameFromSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

/** The partner in an address, or null when there is none. */
export function parsePartner(params: URLSearchParams): Partner | null {
  const slug = cleanSlug(params.get('partner'));
  if (!slug) return null;
  const logo = cleanLogo(params.get('logo'));
  return {
    slug,
    name: cleanName(params.get('brand'), nameFromSlug(slug)),
    color: cleanColor(params.get('color')),
    ...(logo ? { logo } : {}),
  };
}

/** The address parameters that carry a partner, for building links. */
export function partnerParams(partner: Partner, options: { embed?: boolean } = {}): URLSearchParams {
  const params = new URLSearchParams({ partner: partner.slug, brand: partner.name, color: partner.color });
  if (partner.logo) params.set('logo', partner.logo);
  if (options.embed) params.set('embed', '1');
  return params;
}

/** One or two letters for a partner without a logo. */
export function partnerMonogram(name: string): string {
  const words = name.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word));
  const letters = words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? '?').slice(0, 2);
  return letters.toUpperCase();
}

/**
 * Reads the partner from the address and keeps it for the visit.
 *
 * An address with a partner replaces the one kept; an address without one
 * keeps the one already there, so the branding survives moving around the
 * round. `embed` works the same way.
 */
export function syncPartner(params: URLSearchParams): { partner: Partner | null; embed: boolean } {
  const fromUrl = parsePartner(params);
  const embedParam = params.get('embed');
  try {
    if (fromUrl) sessionStorage.setItem(storageKey('partner'), JSON.stringify(fromUrl));
    if (embedParam === '1') sessionStorage.setItem(storageKey('embed'), '1');
    if (embedParam === '0') sessionStorage.removeItem(storageKey('embed'));
  } catch {
    // Without storage the branding still shows on the page that was linked.
  }
  return { partner: fromUrl ?? getActivePartner(), embed: embedParam === '1' || isEmbedded() };
}

/** The partner of this visit, if there is one. */
export function getActivePartner(): Partner | null {
  try {
    const raw = sessionStorage.getItem(storageKey('partner'));
    if (!raw) return null;
    const stored = JSON.parse(raw) as Record<string, unknown>;
    return parsePartner(
      new URLSearchParams({
        partner: String(stored.slug ?? ''),
        brand: String(stored.name ?? ''),
        color: String(stored.color ?? ''),
        logo: String(stored.logo ?? ''),
      }),
    );
  } catch {
    return null;
  }
}

/** True when the round runs inside another site's page. */
export function isEmbedded(): boolean {
  try {
    return sessionStorage.getItem(storageKey('embed')) === '1';
  } catch {
    return false;
  }
}

export type PartnerEvent = 'open' | 'finish';

/**
 * Counts one device opening or finishing a partner round.
 *
 * The server keeps one of each per device, per day, so sending it twice does
 * no harm. A failure is ignored: the round matters more than the count.
 */
export function trackPartnerEvent(
  event: PartnerEvent,
  day: string,
  region: string,
  player: string,
): void {
  const partner = getActivePartner();
  if (!partner || !player) return;
  try {
    void fetch('/api/partner', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ partner: partner.slug, player, day, region, event }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Nothing to do; see above.
  }
}

export interface PartnerStats {
  configured: boolean;
  partner: string;
  players: number;
  opens: number;
  finishes: number;
  returning: number;
  days: { day_key: string; opens: number; finishes: number }[];
  /** False when nobody has asked for the report's key yet. */
  claimed?: boolean;
  error?: string;
}

/**
 * The partner's numbers, for the report page.
 *
 * The key travels in a header, not the address, so it stays out of logs.
 */
export async function fetchPartnerStats(slug: string, key: string): Promise<PartnerStats | null> {
  try {
    const response = await fetch(`/api/partner?partner=${encodeURIComponent(slug)}`, {
      headers: { 'x-partner-key': key },
    });
    const body = (await response.json()) as PartnerStats;
    return body;
  } catch {
    return null;
  }
}

/**
 * Asks for the key to a partner's report. The first to ask for a short name
 * gets it, once; after that the name is taken.
 */
export async function claimPartnerReport(slug: string): Promise<{ key?: string; error?: string }> {
  try {
    const response = await fetch('/api/partner', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'claim', partner: slug }),
    });
    const body = (await response.json()) as { key?: string; error?: string };
    return response.ok && body.key ? { key: body.key } : { error: body.error ?? 'The key could not be made.' };
  } catch {
    return { error: 'The key could not be made. It needs the site’s server, so try it on the live site.' };
  }
}

/** The address of a report, with its key after the #, which never reaches a server. */
export function partnerReportPath(slug: string, key?: string): string {
  return `/for-newsletters/report/${slug}${key ? `#key=${encodeURIComponent(key)}` : ''}`;
}

/** The key in a report address's # part. */
export function readReportKey(hash: string): string {
  return new URLSearchParams(hash.replace(/^#/, '')).get('key') ?? '';
}

/** The round a partner can run: a map's daily round or one sport's. */
export type PartnerRoundId = 'usa' | 'world' | 'soccer' | 'baseball' | 'basketball' | 'football' | 'racing';

/** The feed of the partner's daily card, for RSS-to-email. */
export function partnerFeedUrl(origin: string, partner: Partner, round: PartnerRoundId): string {
  const params = partnerParams(partner);
  params.set('format', 'rss');
  params.set('region', round);
  return `${origin}/api/partner?${params.toString()}`;
}

export interface PartnerEmail {
  day: string;
  link: string;
  html: string;
}

/** The mail snippet of today's first question, for the partner's newsletter. */
export async function fetchPartnerEmail(partner: Partner, region: PartnerRoundId): Promise<PartnerEmail | null> {
  try {
    const params = partnerParams(partner);
    params.set('format', 'email');
    params.set('region', region);
    const response = await fetch(`/api/partner?${params.toString()}`);
    if (!response.ok) return null;
    return (await response.json()) as PartnerEmail;
  } catch {
    return null;
  }
}
