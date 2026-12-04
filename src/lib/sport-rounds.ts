/**
 * Rounds of one sport: ten soccer grounds, ten ballparks, ten race tracks.
 *
 * A partner that writes about one sport wants a round about that sport, not
 * the general one. The questions carry no sport of their own, so it is read
 * from their words: the question, the venue and its other names first, the
 * facts only when those say nothing. Like the daily round, a sport round is
 * the same for everybody on a day, so the server can build the mail card and
 * the feed from it, and a partner's readers can compare scores.
 */

import type { Question } from './question-types.ts';
import { questionPool } from './question-pool.ts';
import { seededRoundForDay } from './game-data.ts';


export type SportId = 'soccer' | 'baseball' | 'basketball' | 'football' | 'racing';

export interface Sport {
  id: SportId;
  /** The name players see. */
  name: string;
  emoji: string;
  /** Words that mark a question as being about the sport. */
  pattern: RegExp;
}

/**
 * The sports with enough questions for a round of ten different places.
 *
 * The order matters: a question that names two sports belongs to the first,
 * so racing and basketball come before the ball games whose words they share.
 */
export const SPORTS: readonly Sport[] = [
  {
    id: 'racing',
    name: 'Motor racing',
    emoji: '🏁',
    pattern: /\b(NASCAR|IndyCar|Indy 500|Indianapolis 500|Formula One|Formula 1|F1|Grand Prix|speedway|Daytona 500|Le Mans|raceway|motorsport|race ?track|circuit)\b/i,
  },
  {
    id: 'basketball',
    name: 'Basketball',
    emoji: '🏀',
    pattern: /\b(NBA|WNBA|basketball|March Madness|Final Four|Lakers|Celtics|Knicks|Bulls|hoops)\b/i,
  },
  {
    id: 'baseball',
    name: 'Baseball',
    emoji: '⚾',
    pattern: /\b(MLB|baseball|World Series|ballpark|home runs?|Yankees|Yankee Stadium|Red Sox|Fenway|Cubs|Wrigley|Dodgers|pitcher|Negro Leagues?|spring training)\b/i,
  },
  {
    id: 'football',
    name: 'American football',
    emoji: '🏈',
    pattern: /\b(NFL|Super Bowl|gridiron|quarterback|touchdown|Packers|Lambeau|Cowboys|Steelers|Patriots|college football|Rose Bowl|Heisman)\b/i,
  },
  {
    id: 'soccer',
    name: 'Soccer',
    emoji: '⚽',
    pattern: /\b(MLS|soccer|World Cup|FIFA|Premier League|Champions League|La Liga|Serie A|Bundesliga|football club|Copa|Old Trafford|Anfield|Bernab[eé]u|Camp Nou|San Siro|Maracan[aã]|Bombonera|Allianz Arena|Wembley|Azteca)\b/i,
  },
];

/** Other sports, whose questions often name a "World Cup" or a stadium too. */
const OTHER_SPORTS = /\b(cricket|rugby|hockey|NHL|Islanders|marathon|tennis|golf|boxing|boxer|bout|Olympics?|athletics|cycling|Tour de France|skiing|swimming|horse racing|Kentucky Derby|Preakness|Belmont|Race Course|Racetrack|thoroughbred|rowing|sailing|America's Cup)\b/i;

const byId = new Map(SPORTS.map((sport) => [sport.id, sport]));

export function isSportId(value: unknown): value is SportId {
  return typeof value === 'string' && byId.has(value as SportId);
}

export function getSport(id: SportId): Sport {
  return byId.get(id) as Sport;
}

/** The sport a question is about, or null when its words do not say. */
export function sportOf(question: Question): SportId | null {
  const name = [question.text, question.venue, question.hint, ...(question.aliases ?? [])].join(' ');
  const facts = question.facts.join(' ');
  if (OTHER_SPORTS.test(name)) return null;
  for (const text of [name, facts]) {
    const sport = SPORTS.find((candidate) => candidate.pattern.test(text));
    if (sport) return sport.id;
  }
  return null;
}

const poolCache = new Map<SportId, Question[]>();

/** Every question about a sport. */
export function sportPool(id: SportId): Question[] {
  let pool = poolCache.get(id);
  if (!pool) {
    pool = questionPool.filter((question) => sportOf(question) === id);
    poolCache.set(id, pool);
  }
  return pool;
}

/** The ten questions of a sport's round on a day. */
export function getSportRoundForDay(dayKey: string, id: SportId): Question[] {
  return seededRoundForDay(sportPool(id), dayKey, sportSeed(id));
}

/**
 * The map a sport round is played on: the American map when every place is
 * in the United States, the world otherwise.
 */
export function sportRegion(questions: readonly Question[]): 'usa' | 'world' {
  return questions.length > 0 && questions.every((question) => question.country === 'United States')
    ? 'usa'
    : 'world';
}

/** The address of a sport's round. */
export function sportPath(id: SportId): string {
  return `/round/${id}`;
}

/** A small stable hash of the sport, so each sport has its own round a day. */
function sportSeed(id: SportId): number {
  let hash = 0;
  for (const char of `sport:${id}`) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return hash >>> 0;
}
