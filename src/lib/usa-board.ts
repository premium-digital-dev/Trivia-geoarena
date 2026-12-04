/**
 * The American places the game asks about, as the home page's maps show
 * them: the globe at the top when it turns to the United States, and the map
 * of the country further down.
 */

import { VENUES, type Venue } from '@/lib/venues';

/** The lower 48, west to east. Alaska and Hawaii stay off this picture. */
export const USA_BOUNDS: [[number, number], [number, number]] = [
  [-125.5, 24],
  [-66.5, 49.6],
];

export const AMERICAN_VENUES = VENUES.filter(
  (venue) =>
    venue.country === 'United States' &&
    venue.lng > USA_BOUNDS[0][0] &&
    venue.lng < USA_BOUNDS[1][0] &&
    venue.lat > USA_BOUNDS[0][1] &&
    venue.lat < USA_BOUNDS[1][1],
);

/** A moment or a story rather than a ground. */
export function isMoment(venue: Venue): boolean {
  return venue.category === 'event' || venue.category === 'athlete';
}

/** The places as map points, only those west of `edge` (a longitude). */
export function venueDots(venues: Venue[], edge: number) {
  return {
    type: 'FeatureCollection' as const,
    features: venues
      .filter((venue) => venue.lng <= edge)
      .map((venue) => ({
        type: 'Feature' as const,
        properties: { moment: isMoment(venue) ? 1 : 0 },
        geometry: { type: 'Point' as const, coordinates: [venue.lng, venue.lat] },
      })),
  };
}
