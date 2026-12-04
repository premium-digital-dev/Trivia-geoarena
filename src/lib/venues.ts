/**
 * The venue guides: one page for every place the game asks about.
 *
 * Each question names its venue, so the guides are built from the questions
 * themselves - the facts a player reads after answering, the country, the
 * photograph and its credit. Nothing here is written twice, so a fact fixed in
 * a question is fixed in its guide as well.
 */

import { calculateDistance } from './game-data.ts';
import { questionPool } from './question-pool.ts';
import type { Question } from './question-types.ts';

/**
 * Where the venue is, for the line under its name. Most hints name a place
 * ("Pittsburgh, Pennsylvania"); the rest are clues ("Capital of Spain"), which
 * read as nonsense out of the game, so those fall back to the country.
 */
export function venuePlace(venue: Venue): string {
  const hint = venue.hint?.trim();
  if (!hint || !hint.includes(',')) return venue.country;
  return hint.includes(venue.country) || venue.country === 'United States' ? hint : `${hint}, ${venue.country}`;
}

export interface Venue {
  /** The address after /venues/. */
  slug: string;
  name: string;
  country: string;
  /** Where it is, in a few words, as the question's hint gives it. */
  hint?: string;
  lat: number;
  lng: number;
  category: Question['category'];
  facts: string[];
  image?: Question['image'];
  /** The questions the game asks about the place. */
  questions: string[];
}

export const VENUE_KIND: Record<Question['category'], string> = {
  stadium: 'Stadium',
  club: 'Club ground',
  event: 'Historic moment',
  athlete: 'Athlete story',
};

/** "Santiago Bernabéu" -> "santiago-bernabeu". */
export function venueSlug(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildVenues(): Venue[] {
  const bySlug = new Map<string, Venue>();
  for (const question of questionPool) {
    const name = question.venue ?? question.text;
    const slug = venueSlug(name) || question.id;
    const known = bySlug.get(slug);
    // A ground can be asked about twice - once for itself, once for a final
    // played there. It is still one place, so it gets one page.
    if (known) {
      known.facts = [...new Set([...known.facts, ...question.facts])];
      known.questions.push(question.text);
      known.image ??= question.image;
      continue;
    }
    bySlug.set(slug, {
      slug,
      name,
      country: question.country,
      hint: question.hint,
      lat: question.lat,
      lng: question.lng,
      category: question.category,
      facts: [...question.facts],
      image: question.image,
      questions: [question.text],
    });
  }
  // The same ground also turns up under a longer name ("Wembley Stadium 2024
  // final", "Old Trafford, Manchester"). When one name extends another and the
  // two stand within 2 km, they are one place; the shorter name keeps the page.
  const venues = [...bySlug.values()].sort((a, b) => a.slug.length - b.slug.length);
  const kept: Venue[] = [];
  for (const venue of venues) {
    const same = kept.find(
      (other) =>
        venue.slug.startsWith(`${other.slug}-`) &&
        calculateDistance(venue.lat, venue.lng, other.lat, other.lng) < 2,
    );
    if (!same) {
      kept.push(venue);
      continue;
    }
    same.facts = [...new Set([...same.facts, ...venue.facts])];
    same.questions.push(...venue.questions);
    same.image ??= venue.image;
  }
  return kept.sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

/** Every venue, in alphabetical order. */
export const VENUES: Venue[] = buildVenues();

export function findVenue(slug: string | undefined): Venue | undefined {
  return slug ? VENUES.find((venue) => venue.slug === slug) : undefined;
}

/** The closest other venues, with their distance in kilometres. */
export function nearbyVenues(venue: Venue, count = 5): { venue: Venue; km: number }[] {
  return VENUES.filter((other) => other.slug !== venue.slug)
    .map((other) => ({ venue: other, km: Math.round(calculateDistance(venue.lat, venue.lng, other.lat, other.lng)) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, count);
}

/** The venues grouped by country, the countries with the most first. */
export function venuesByCountry(): { country: string; venues: Venue[] }[] {
  const groups = new Map<string, Venue[]>();
  for (const venue of VENUES) {
    groups.set(venue.country, [...(groups.get(venue.country) ?? []), venue]);
  }
  return [...groups]
    .map(([country, venues]) => ({ country, venues }))
    .sort((a, b) => b.venues.length - a.venues.length || a.country.localeCompare(b.country, 'en'));
}

/** A fact without the emoji it starts with, for places that show no emoji. */
export function plainFact(fact: string): string {
  return fact.replace(/^[^\p{L}\p{N}"'(]+/u, '').trim();
}
