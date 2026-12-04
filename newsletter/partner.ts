/**
 * The mail snippet a partner pastes into their own newsletter.
 *
 * It is one card: the partner's name, today's first question, its photo and
 * a button in the partner's colour that opens the round under their name.
 * Mail apps run no scripts and draw no maps, so the card is a picture and a
 * link, built from tables and inline styles like the daily email.
 */

import { escapeHtml } from '../src/lib/html.ts';
import { partnerParams, type Partner } from '../src/lib/partners.ts';
import { getSport, isSportId, sportPath, type SportId } from '../src/lib/sport-rounds.ts';
import { photo, type FeaturedQuestion } from './daily.ts';

/** The round a partner runs: the daily one of a map, or one sport's. */
export type PartnerRound = 'usa' | 'world' | SportId;

/** The round in an address, the American daily one when it names none. */
export function cleanPartnerRound(value: unknown): PartnerRound {
  if (value === 'world') return 'world';
  return isSportId(value) ? value : 'usa';
}

/** What the card calls the round: "today's soccer round". */
function roundName(round: PartnerRound): string {
  return isSportId(round) ? `today's ${getSport(round).name.toLowerCase()} round` : "today's geography round";
}

export interface PartnerEmailInput {
  partner: Partner;
  site: string;
  day: string;
  region: PartnerRound;
  question: string;
  image?: FeaturedQuestion['image'];
}

/** The round under the partner's name, with tags that say where it came from. */
export function partnerRoundUrl(
  input: Pick<PartnerEmailInput, 'partner' | 'site' | 'day' | 'region'> & { medium?: string },
): string {
  const params = partnerParams(input.partner);
  params.set('date', input.day);
  params.set('utm_source', input.partner.slug);
  params.set('utm_medium', input.medium ?? 'email');
  params.set('utm_campaign', 'partner-daily');
  const path = isSportId(input.region) ? sportPath(input.region) : input.region === 'world' ? '/world' : '/daily';
  return `${input.site.replace(/\/$/, '')}${path}?${params.toString()}`;
}

export function buildPartnerEmail(input: PartnerEmailInput): { link: string; html: string } {
  const { partner } = input;
  const link = escapeHtml(partnerRoundUrl(input));
  const color = escapeHtml(partner.color);
  const picture = input.image
    ? `<tr><td style="padding:0 18px;"><a href="${link}" target="_blank" style="display:block;text-decoration:none;">${photo(input.image, 524, 260, 12)}</a></td></tr>`
    : '';

  const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E6E1DD;border-radius:16px;font-family:Arial,Helvetica,sans-serif;">
<tr><td style="padding:20px 22px 0;text-align:center;">
<p style="margin:0 0 8px 0;font-size:11px;line-height:16px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:${color};">${escapeHtml(partner.name)} &middot; ${escapeHtml(roundName(input.region))}</p>
<a href="${link}" target="_blank" style="display:block;color:#1F3447;text-decoration:none;">
<h2 style="margin:0 0 16px 0;font-family:'Trebuchet MS',Arial,Helvetica,sans-serif;font-size:24px;line-height:31px;font-weight:800;color:#1F3447;">${escapeHtml(input.question)}</h2>
</a>
</td></tr>
${picture}
<tr><td style="padding:18px 22px 20px;text-align:center;">
<a href="${link}" target="_blank" style="display:inline-block;background:${color};border-radius:999px;color:#FFFFFF;font-size:14px;line-height:20px;font-weight:800;letter-spacing:0.03em;padding:14px 26px;text-decoration:none;text-transform:uppercase;">Drop your pin &nbsp;&#8594;</a>
<p style="margin:10px 0 0 0;font-size:12px;line-height:18px;color:#7B8A99;">Ten places, one map, about three minutes. Powered by USA GeoArena.</p>
</td></tr>
</table>`;

  return { link: partnerRoundUrl(input), html };
}
