/**
 * Sports trivia quizzes: ten questions, four options, one right answer.
 *
 * The map game asks where a place is; these ask what happened there. Each
 * quiz is built around a theme rather than a league, so one quiz moves from a
 * ballpark to a racetrack to a golf course. Every question is tied to a venue
 * that already has a credited Commons photograph in `question-images.ts`, so
 * the picture beside a question is always the real place and its licence
 * travels with it.
 *
 * The photo sets the scene but never gives the answer away: no option may be
 * the venue in the picture, and questions about a team are not paired with a
 * photo of that team's own stadium. Questions are written by hand and stick
 * to well-documented facts. A photo can serve many quizzes but appears only
 * once within a quiz.
 *
 * A quiz is worth 1,000 points, like a map round: 100 for each right answer.
 */

import { questionImages } from './question-images.ts';
import type { Question } from './question-types.ts';

export type QuizImage = NonNullable<Question['image']>;

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  /** Index of the right option. */
  answer: number;
  /** Shown once the player has answered, whether they were right or not. */
  explanation: string;
  /** A key into `questionImages`. */
  imageId: string;
}

export interface Quiz {
  slug: string;
  title: string;
  description: string;
  /** A key into `questionImages`, used on the quiz card. */
  coverImageId: string;
  category: QuizCategory;
  questions: QuizQuestion[];
}

/** A quiz as the list page sees it: everything but the questions. */
export type QuizInfo = Omit<Quiz, 'questions'> & {
  load: () => Promise<{ default: QuizQuestion[] }>;
};

/** Points for one right answer. Ten of them make a 1,000-point quiz. */
export const POINTS_PER_QUESTION = 100;

/** The clock on every question; when it runs out the question is lost. */
export const QUESTION_SECONDS = 30;

/** What the "extra time" lifeline adds to the clock. */
export const EXTRA_SECONDS = 15;

export type LifelineId = 'fifty' | 'time' | 'retry';

export interface Lifeline {
  id: LifelineId;
  label: string;
  description: string;
  /** Taken off the question's points if it is then answered right. */
  cost: number;
}

/**
 * Help the player can buy once per quiz. A lifeline costs nothing up front;
 * its price comes off the points of the question it was used on, so a wrong
 * answer is no worse than without it.
 */
export const LIFELINES: Lifeline[] = [
  { id: 'fifty', label: '50:50', description: 'Removes two wrong answers', cost: 50 },
  { id: 'time', label: `+${EXTRA_SECONDS} sec`, description: `Adds ${EXTRA_SECONDS} seconds to the clock`, cost: 20 },
  { id: 'retry', label: 'Second chance', description: 'A wrong pick gets one more try', cost: 40 },
];

/** Points for a right answer after the lifelines used on that question. */
export function questionPoints(used: readonly LifelineId[]): number {
  const cost = LIFELINES.filter((lifeline) => used.includes(lifeline.id)).reduce(
    (sum, lifeline) => sum + lifeline.cost,
    0,
  );
  return Math.max(0, POINTS_PER_QUESTION - cost);
}

/** The two wrong options a 50:50 takes away. */
export function fiftyFiftyHidden(question: QuizQuestion, random = Math.random): number[] {
  const wrong = question.options.map((_, index) => index).filter((index) => index !== question.answer);
  for (let i = wrong.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [wrong[i], wrong[j]] = [wrong[j], wrong[i]];
  }
  return wrong.slice(0, 2);
}

export const QUIZ_CATEGORIES = [
  'Mixed',
  'Baseball',
  'Football',
  'Basketball',
  'Hockey',
  'Racing',
  'Golf & Tennis',
  'Olympics',
  'Soccer',
] as const;

export type QuizCategory = (typeof QUIZ_CATEGORIES)[number];

/**
 * Every quiz the site has, without its questions.
 *
 * The questions live in `quiz-sets/`, one file per quiz, and are loaded only
 * when a quiz is opened, so a hundred quizzes cost the list page nothing.
 */
export const QUIZ_CATALOG: QuizInfo[] = [
  {
    slug: 'famous-firsts',
    title: 'Famous Firsts',
    category: 'Mixed',
    description: 'The first night game, the first Olympics on American soil and other debuts that changed sport.',
    coverImageId: 'us-venue-404',
    load: () => import('./quiz-sets/famous-firsts.ts'),
  },
  {
    slug: 'records-and-legends',
    title: 'Records & Legends',
    category: 'Mixed',
    description: 'Iron men, Triple Crowns and the marks nobody has touched since.',
    coverImageId: 'us-venue-125',
    load: () => import('./quiz-sets/records-and-legends.ts'),
  },
  {
    slug: 'big-moments',
    title: 'Big Moments',
    category: 'Mixed',
    description: 'Famous shots, famous catches and the nights people still talk about.',
    coverImageId: 'us-venue-057',
    load: () => import('./quiz-sets/big-moments.ts'),
  },
  {
    slug: 'lost-venues',
    title: 'Lost Venues',
    category: 'Mixed',
    description: 'Ballparks, domes and stadiums that are gone, and the stories they left behind.',
    coverImageId: 'us-venue-408',
    load: () => import('./quiz-sets/lost-venues.ts'),
  },
  {
    slug: 'traditions-and-rituals',
    title: 'Traditions & Rituals',
    category: 'Mixed',
    description: 'Milk, flower blankets, a jumping student section and the habits that make a venue home.',
    coverImageId: 'us-venue-318',
    load: () => import('./quiz-sets/traditions-and-rituals.ts'),
  },
  {
    slug: 'courts-tracks-and-fairways',
    title: 'Courts, Tracks & Fairways',
    category: 'Mixed',
    description: 'Racetracks, tennis courts, golf links and gyms, all in one quiz.',
    coverImageId: 'us-venue-111',
    load: () => import('./quiz-sets/courts-tracks-and-fairways.ts'),
  },
  {
    slug: 'modern-marvels',
    title: 'Modern Marvels',
    category: 'Mixed',
    description: 'Opening roofs, record-setting stadiums and arenas built for the new era.',
    coverImageId: 'us-venue-014',
    load: () => import('./quiz-sets/modern-marvels.ts'),
  },
  {
    slug: 'ballpark-quirks',
    title: 'Ballpark Quirks',
    category: 'Baseball',
    description: 'Green Monsters, ivy walls, splash hits and the strange corners that make each park its own.',
    coverImageId: '17',
    load: () => import('./quiz-sets/ballpark-quirks.ts'),
  },
  {
    slug: 'world-series-moments',
    title: 'World Series Moments',
    category: 'Baseball',
    description: 'Walk-offs, perfect games, earthquakes and curses broken on baseball\'s biggest stage.',
    coverImageId: 'us-story-204',
    load: () => import('./quiz-sets/world-series-moments.ts'),
  },
  {
    slug: 'baseball-hall-of-fame',
    title: 'Cooperstown Calling',
    category: 'Baseball',
    description: 'First classes, unanimous votes and the milestones that earned a plaque in Cooperstown.',
    coverImageId: 'us-story-237',
    load: () => import('./quiz-sets/baseball-hall-of-fame.ts'),
  },
  {
    slug: 'super-bowl-sundays',
    title: 'Super Bowl Sundays',
    category: 'Football',
    description: 'Blackouts, 28-3 comebacks and the MVPs who owned the biggest Sunday of the year.',
    coverImageId: 'us-venue-240',
    load: () => import('./quiz-sets/super-bowl-sundays.ts'),
  },
  {
    slug: 'college-football-saturdays',
    title: 'College Football Saturdays',
    category: 'Football',
    description: 'Hedges, swamps, Death Valley and the rivalries that fill 100,000 seats every fall.',
    coverImageId: '32',
    load: () => import('./quiz-sets/college-football-saturdays.ts'),
  },
  {
    slug: 'gridiron-homes',
    title: 'Gridiron Homes',
    category: 'Football',
    description: 'Frozen tundra, holes in the roof and the loudest crowd on record.',
    coverImageId: 'us-venue-026',
    load: () => import('./quiz-sets/gridiron-homes.ts'),
  },
  {
    slug: 'march-madness',
    title: 'March Madness',
    category: 'Basketball',
    description: 'Wooden\'s dynasty, freshman game-winners and the buzzer-beaters that broke brackets.',
    coverImageId: 'us-story-240',
    load: () => import('./quiz-sets/march-madness.ts'),
  },
  {
    slug: 'finals-legends',
    title: 'Finals Legends',
    category: 'Basketball',
    description: 'Russell\'s rings, Jordan\'s last shot and the nights titles were won on one play.',
    coverImageId: 'us-venue-057',
    load: () => import('./quiz-sets/finals-legends.ts'),
  },
  {
    slug: 'hockey-nights',
    title: 'Hockey Nights',
    category: 'Hockey',
    description: 'Miracles on ice, Forum riots, flying goals and the long chase for Lord Stanley\'s Cup.',
    coverImageId: '21',
    load: () => import('./quiz-sets/hockey-nights.ts'),
  },
  {
    slug: 'speedway-legends',
    title: 'Speedway Legends',
    category: 'Racing',
    description: 'Milk at the Brickyard, The King\'s 200 wins and the ovals that made stock-car legends.',
    coverImageId: 'us-venue-110',
    load: () => import('./quiz-sets/speedway-legends.ts'),
  },
  {
    slug: 'grand-prix-world',
    title: 'Grand Prix World',
    category: 'Racing',
    description: 'From Silverstone in 1950 to Monaco\'s streets and the night race under Singapore\'s lights.',
    coverImageId: '23',
    load: () => import('./quiz-sets/grand-prix-world.ts'),
  },
  {
    slug: 'triple-crown-trail',
    title: 'Triple Crown Trail',
    category: 'Racing',
    description: 'Roses, black-eyed Susans and Secretariat\'s 31 lengths: the long road to the Triple Crown.',
    coverImageId: 'us-venue-119',
    load: () => import('./quiz-sets/triple-crown-trail.ts'),
  },
  {
    slug: 'majors-of-golf',
    title: 'Majors of Golf',
    category: 'Golf & Tennis',
    description: 'Green jackets, the Claret Jug and the records Jack and Tiger left behind.',
    coverImageId: 'us-venue-125',
    load: () => import('./quiz-sets/majors-of-golf.ts'),
  },
  {
    slug: 'grand-slam-tennis',
    title: 'Grand Slam Tennis',
    category: 'Golf & Tennis',
    description: 'Grass, clay and hard courts, and the champions who conquered all four.',
    coverImageId: 's101',
    load: () => import('./quiz-sets/grand-slam-tennis.ts'),
  },
  {
    slug: 'olympic-games-usa',
    title: 'Olympics in America',
    category: 'Olympics',
    description: 'World\'s fairs, a Miracle on Ice and perfect 10s from St. Louis to Salt Lake City.',
    coverImageId: '21',
    load: () => import('./quiz-sets/olympic-games-usa.ts'),
  },
  {
    slug: 'olympic-legends',
    title: 'Olympic Legends',
    category: 'Olympics',
    description: 'Barefoot marathons, perfect 10s and the jumps and sprints that rewrote the record books.',
    coverImageId: 'a1',
    load: () => import('./quiz-sets/olympic-legends.ts'),
  },
  {
    slug: 'world-cup-stories',
    title: 'World Cup Stories',
    category: 'Soccer',
    description: 'Hat-tricks, head-butts and shootout heartbreak from Montevideo 1930 to Lusail 2022.',
    coverImageId: 'e21',
    load: () => import('./quiz-sets/world-cup-stories.ts'),
  },
  {
    slug: 'european-football-grounds',
    title: 'European Football Grounds',
    category: 'Soccer',
    description: 'Famous terraces, Champions League comebacks and the finals that made Europe\'s great grounds.',
    coverImageId: '3',
    load: () => import('./quiz-sets/european-football-grounds.ts'),
  },
  {
    slug: 'south-american-football',
    title: 'South American Football',
    category: 'Soccer',
    description: 'Chocolate boxes, thin air and the clubs and legends who made the Copa Libertadores.',
    coverImageId: '20',
    load: () => import('./quiz-sets/south-american-football.ts'),
  },
  {
    slug: 'domes-and-roofs',
    title: 'Domes & Roofs',
    category: 'Mixed',
    description: 'Domes held up by air, roofs that open like a lens and fields that roll outside for sun.',
    coverImageId: 'us-venue-408',
    load: () => import('./quiz-sets/domes-and-roofs.ts'),
  },
  {
    slug: 'pitching-greats',
    title: 'Pitching Greats',
    category: 'Baseball',
    description: 'Perfect games, 12 perfect innings and the arms behind the records nobody touches.',
    coverImageId: '17',
    load: () => import('./quiz-sets/pitching-greats.ts'),
  },
  {
    slug: 'home-run-kings',
    title: 'Home Run Kings',
    category: 'Baseball',
    description: 'From Ruth\'s 60 to Aaron\'s 715: the swings, the chases and the pitchers on the wrong end.',
    coverImageId: '12',
    load: () => import('./quiz-sets/home-run-kings.ts'),
  },
  {
    slug: 'quarterback-greats',
    title: 'Quarterback Greats',
    category: 'Football',
    description: 'Guarantees, comebacks and ice-cold drives from the men under center.',
    coverImageId: 'us-venue-026',
    load: () => import('./quiz-sets/quarterback-greats.ts'),
  },
  {
    slug: 'coaching-dynasties',
    title: 'Coaching Dynasties',
    category: 'Football',
    description: 'Lombardi, Shula, the Steel Curtain and the coaches who built empires.',
    coverImageId: 'us-venue-405',
    load: () => import('./quiz-sets/coaching-dynasties.ts'),
  },
  {
    slug: 'bowl-season',
    title: 'Bowl Season',
    category: 'Football',
    description: 'The Granddaddy of Them All and the New Year\'s games that settled seasons.',
    coverImageId: '32',
    load: () => import('./quiz-sets/bowl-season.ts'),
  },
  {
    slug: 'hardwood-records',
    title: 'Hardwood Records',
    category: 'Basketball',
    description: 'A 100-point night in Hershey, the shot clock and the marks that still stand.',
    coverImageId: 'us-story-019',
    load: () => import('./quiz-sets/hardwood-records.ts'),
  },
  {
    slug: 'college-hoops-cathedrals',
    title: 'College Hoops Cathedrals',
    category: 'Basketball',
    description: 'Old gyms, famous floors and the coaches whose names hang over them.',
    coverImageId: 'us-athlete-114',
    load: () => import('./quiz-sets/college-hoops-cathedrals.ts'),
  },
  {
    slug: 'stanley-cup-dynasties',
    title: 'Stanley Cup Dynasties',
    category: 'Hockey',
    description: 'Five straight in Montreal, four on Long Island and the trophy that carries every name.',
    coverImageId: 'e29',
    load: () => import('./quiz-sets/stanley-cup-dynasties.ts'),
  },
  {
    slug: 'hockey-greats',
    title: 'Hockey Greats',
    category: 'Hockey',
    description: '92 goals, a goalie\'s first mask and the legends who made the game.',
    coverImageId: 'us-story-020',
    load: () => import('./quiz-sets/hockey-greats.ts'),
  },
  {
    slug: 'endurance-racing',
    title: 'Endurance Racing',
    category: 'Racing',
    description: 'Twenty-four hours at Le Mans, twelve at Sebring and the cars built to last.',
    coverImageId: 'us-venue-112',
    load: () => import('./quiz-sets/endurance-racing.ts'),
  },
  {
    slug: 'the-indy-500',
    title: 'The Indy 500',
    category: 'Racing',
    description: 'A yard of bricks, 33 starters and the faces on the Borg-Warner Trophy.',
    coverImageId: 'us-venue-109',
    load: () => import('./quiz-sets/the-indy-500.ts'),
  },
  {
    slug: 'tennis-rivalries',
    title: 'Tennis Rivalries',
    category: 'Golf & Tennis',
    description: 'Borg and McEnroe, Chris and Martina, Roger and Rafa: tennis at its fiercest.',
    coverImageId: 's101',
    load: () => import('./quiz-sets/tennis-rivalries.ts'),
  },
  {
    slug: 'golf-greats-of-america',
    title: 'Golf Greats of America',
    category: 'Golf & Tennis',
    description: 'Bobby Jones, Ben Hogan, Babe Zaharias and the comebacks that made golf American.',
    coverImageId: 'us-venue-125',
    load: () => import('./quiz-sets/golf-greats-of-america.ts'),
  },
  {
    slug: 'winter-olympics',
    title: 'Winter Olympics',
    category: 'Olympics',
    description: 'Chamonix to Salt Lake City: skates, sleds and a Jamaican bobsled team.',
    coverImageId: 'us-story-003',
    load: () => import('./quiz-sets/winter-olympics.ts'),
  },
  {
    slug: 'olympic-host-cities',
    title: 'Olympic Host Cities',
    category: 'Olympics',
    description: 'Marble stadiums, thin air and the cities that built for the Summer Games.',
    coverImageId: 'e26',
    load: () => import('./quiz-sets/olympic-host-cities.ts'),
  },
  {
    slug: 'soccer-in-america',
    title: 'Soccer in America',
    category: 'Soccer',
    description: 'An upset in Brazil, Pelé in New York and a World Cup in the Rose Bowl.',
    coverImageId: 'us-venue-015',
    load: () => import('./quiz-sets/soccer-in-america.ts'),
  },
  {
    slug: 'womens-world-cup',
    title: 'Women\'s World Cup',
    category: 'Soccer',
    description: 'From China 1991 to Vancouver 2015: the finals, the records and the stars.',
    coverImageId: '32',
    load: () => import('./quiz-sets/womens-world-cup.ts'),
  },
  {
    slug: 'english-football',
    title: 'English Football',
    category: 'Soccer',
    description: 'The oldest cup, the Invincibles and the 5,000-to-1 champions.',
    coverImageId: 'e7',
    load: () => import('./quiz-sets/english-football.ts'),
  },
  {
    slug: 'breaking-barriers',
    title: 'Breaking Barriers',
    category: 'Mixed',
    description: 'The athletes who went first and opened the door for everyone after them.',
    coverImageId: 'us-story-209',
    load: () => import('./quiz-sets/breaking-barriers.ts'),
  },
  {
    slug: 'great-rivalries',
    title: 'Great Rivalries',
    category: 'Mixed',
    description: 'Curses, The Game and the matchups that fans circle every season.',
    coverImageId: '17',
    load: () => import('./quiz-sets/great-rivalries.ts'),
  },
  {
    slug: 'negro-leagues-legends',
    title: 'Negro Leagues Legends',
    category: 'Baseball',
    description: 'Rube Foster\'s league, Josh Gibson\'s power and the stars who played in its shadow.',
    coverImageId: 'us-story-203',
    load: () => import('./quiz-sets/negro-leagues-legends.ts'),
  },
  {
    slug: 'baseball-iron-men',
    title: 'Baseball Iron Men',
    category: 'Baseball',
    description: 'Streaks, seasons and arms that never quit: the game\'s most durable players.',
    coverImageId: 'us-venue-048',
    load: () => import('./quiz-sets/baseball-iron-men.ts'),
  },
  {
    slug: 'gridiron-records',
    title: 'Gridiron Records',
    category: 'Football',
    description: 'A 2,105-yard season, a 222-0 rout and the marks that made football history.',
    coverImageId: 'us-venue-019',
    load: () => import('./quiz-sets/gridiron-records.ts'),
  },
  {
    slug: 'heisman-trophy',
    title: 'Heisman Trophy',
    category: 'Football',
    description: 'The stiff-arm statue, a two-time winner and the stars who took it home.',
    coverImageId: 'us-venue-102',
    load: () => import('./quiz-sets/heisman-trophy.ts'),
  },
  {
    slug: 'playoff-classics',
    title: 'Playoff Classics',
    category: 'Football',
    description: 'Miracles, freezers and epics: the postseason games fans still talk about.',
    coverImageId: 'us-venue-405',
    load: () => import('./quiz-sets/playoff-classics.ts'),
  },
  {
    slug: 'basketball-dynasties',
    title: 'Basketball Dynasties',
    category: 'Basketball',
    description: 'Russell\'s Celtics, Showtime, the Bulls and the teams that ruled their eras.',
    coverImageId: 'us-venue-059',
    load: () => import('./quiz-sets/basketball-dynasties.ts'),
  },
  {
    slug: 'womens-basketball',
    title: 'Women\'s Basketball',
    category: 'Basketball',
    description: 'Pat Summitt, UConn, the first dunks and the birth of a pro league.',
    coverImageId: 'us-venue-057',
    load: () => import('./quiz-sets/womens-basketball.ts'),
  },
  {
    slug: 'olympic-hockey',
    title: 'Olympic Hockey',
    category: 'Hockey',
    description: 'The Miracle on Ice, the golden goal and a century of hockey at the Games.',
    coverImageId: '21',
    load: () => import('./quiz-sets/olympic-hockey.ts'),
  },
  {
    slug: 'hockey-records',
    title: 'Hockey Records',
    category: 'Hockey',
    description: 'Six overtimes, three goals in 21 seconds and records built to last.',
    coverImageId: 'e29',
    load: () => import('./quiz-sets/hockey-records.ts'),
  },
  {
    slug: 'racing-legends',
    title: 'Racing Legends',
    category: 'Racing',
    description: 'The King, the Intimidator, A.J. and Mario: the drivers who defined racing.',
    coverImageId: 'us-venue-110',
    load: () => import('./quiz-sets/racing-legends.ts'),
  },
  {
    slug: 'formula-one-champions',
    title: 'Formula One Champions',
    category: 'Racing',
    description: 'Fangio, Clark, Senna and the Americans who won the world title.',
    coverImageId: '28',
    load: () => import('./quiz-sets/formula-one-champions.ts'),
  },
  {
    slug: 'us-open-tennis',
    title: 'US Open Tennis',
    category: 'Golf & Tennis',
    description: 'Forest Hills to Flushing Meadows: the Slam that never sleeps.',
    coverImageId: 's102',
    load: () => import('./quiz-sets/us-open-tennis.ts'),
  },
  {
    slug: 'the-masters',
    title: 'The Masters',
    category: 'Golf & Tennis',
    description: 'Green jackets, Amen Corner and the Sundays at Augusta that made history.',
    coverImageId: 'us-venue-125',
    load: () => import('./quiz-sets/the-masters.ts'),
  },
  {
    slug: 'olympic-track-and-field',
    title: 'Olympic Track and Field',
    category: 'Olympics',
    description: 'Owens in Berlin, Beamon\'s leap and the Flop that changed the high jump.',
    coverImageId: 'a1',
    load: () => import('./quiz-sets/olympic-track-and-field.ts'),
  },
  {
    slug: 'olympic-swimming',
    title: 'Olympic Swimming',
    category: 'Olympics',
    description: 'Spitz, Phelps, Ledecky and the swimmers who owned the pool.',
    coverImageId: 'a9',
    load: () => import('./quiz-sets/olympic-swimming.ts'),
  },
  {
    slug: 'champions-league-nights',
    title: 'Champions League Nights',
    category: 'Soccer',
    description: 'The Lisbon Lions, the miracle of Istanbul and Europe\'s biggest club nights.',
    coverImageId: 'e5',
    load: () => import('./quiz-sets/champions-league-nights.ts'),
  },
  {
    slug: 'world-cup-finals',
    title: 'World Cup Finals',
    category: 'Soccer',
    description: 'From Montevideo to Berlin: the matches that decided the World Cup.',
    coverImageId: 'e6',
    load: () => import('./quiz-sets/world-cup-finals.ts'),
  },
  {
    slug: 'boxing-legends',
    title: 'Boxing Legends',
    category: 'Mixed',
    description: 'The Rumble in the Jungle, 49-0 and the fighters who ruled the ring.',
    coverImageId: 'us-venue-057',
    load: () => import('./quiz-sets/boxing-legends.ts'),
  },
  {
    slug: 'sports-nicknames',
    title: 'Sports Nicknames',
    category: 'Mixed',
    description: 'The Great One, the Bambino and the names fans gave their heroes.',
    coverImageId: '12',
    load: () => import('./quiz-sets/sports-nicknames.ts'),
  },
  {
    slug: 'greatest-comebacks',
    title: 'Greatest Comebacks',
    category: 'Mixed',
    description: 'Down and out, then back on top: the rallies nobody saw coming.',
    coverImageId: 'us-venue-134',
    load: () => import('./quiz-sets/greatest-comebacks.ts'),
  },
  {
    slug: 'perfect-games',
    title: 'Perfect Games',
    category: 'Baseball',
    description: 'Twenty-seven up, twenty-seven down: perfect games, no-hitters and the near misses.',
    coverImageId: '12',
    load: () => import('./quiz-sets/perfect-games.ts'),
  },
  {
    slug: 'batting-champions',
    title: 'Batting Champions',
    category: 'Baseball',
    description: '.400 seasons, 56 straight games and the purest hitters the game has seen.',
    coverImageId: 'us-venue-403',
    load: () => import('./quiz-sets/batting-champions.ts'),
  },
  {
    slug: 'baseball-managers',
    title: 'Baseball Managers',
    category: 'Baseball',
    description: 'Connie Mack\'s 50 years, Casey\'s Yankees and the skippers who ran the dugout.',
    coverImageId: 'us-venue-134',
    load: () => import('./quiz-sets/baseball-managers.ts'),
  },
  {
    slug: 'draft-day-legends',
    title: 'Draft Day Legends',
    category: 'Football',
    description: 'Steals, busts, holdouts and trades: the picks that shaped pro football.',
    coverImageId: 'us-story-216',
    load: () => import('./quiz-sets/draft-day-legends.ts'),
  },
  {
    slug: 'running-back-greats',
    title: 'Running Back Greats',
    category: 'Football',
    description: 'Jim Brown, Sweetness, Barry and the backs who carried their teams.',
    coverImageId: 'us-venue-019',
    load: () => import('./quiz-sets/running-back-greats.ts'),
  },
  {
    slug: 'defensive-legends',
    title: 'Defensive Legends',
    category: 'Football',
    description: 'The Steel Curtain, the 46 and the defenders who struck fear into offenses.',
    coverImageId: 'us-venue-405',
    load: () => import('./quiz-sets/defensive-legends.ts'),
  },
  {
    slug: 'point-guard-greats',
    title: 'Point Guard Greats',
    category: 'Basketball',
    description: 'Cousy, the Big O, Magic, Stockton and the floor generals who ran the show.',
    coverImageId: 'us-venue-059',
    load: () => import('./quiz-sets/point-guard-greats.ts'),
  },
  {
    slug: 'college-hoops-coaches',
    title: 'College Hoops Coaches',
    category: 'Basketball',
    description: 'Wooden, Rupp, Dean Smith, Coach K and the sidelines they ruled.',
    coverImageId: 'us-story-221',
    load: () => import('./quiz-sets/college-hoops-coaches.ts'),
  },
  {
    slug: 'goalie-greats',
    title: 'Goalie Greats',
    category: 'Hockey',
    description: 'The first mask, the Dominator and the netminders who stood on their heads.',
    coverImageId: 'e29',
    load: () => import('./quiz-sets/goalie-greats.ts'),
  },
  {
    slug: 'original-six',
    title: 'Original Six',
    category: 'Hockey',
    description: 'Six teams, 25 seasons and the arenas where hockey\'s golden era was played.',
    coverImageId: 'us-venue-057',
    load: () => import('./quiz-sets/original-six.ts'),
  },
  {
    slug: 'daytona-500',
    title: 'Daytona 500',
    category: 'Racing',
    description: 'Photo finishes, last-lap crashes and the Great American Race.',
    coverImageId: 'us-venue-110',
    load: () => import('./quiz-sets/daytona-500.ts'),
  },
  {
    slug: 'kentucky-derby',
    title: 'Kentucky Derby',
    category: 'Racing',
    description: 'Twin spires, a blanket of roses and the most exciting two minutes in sports.',
    coverImageId: 'us-venue-119',
    load: () => import('./quiz-sets/kentucky-derby.ts'),
  },
  {
    slug: 'wimbledon',
    title: 'Wimbledon',
    category: 'Golf & Tennis',
    description: 'Strawberries, all-white kit and the championships on the grass of London.',
    coverImageId: 's101',
    load: () => import('./quiz-sets/wimbledon.ts'),
  },
  {
    slug: 'ryder-cup',
    title: 'Ryder Cup',
    category: 'Golf & Tennis',
    description: 'Concessions, comebacks and miracles: America against Europe every two years.',
    coverImageId: 'us-story-232',
    load: () => import('./quiz-sets/ryder-cup.ts'),
  },
  {
    slug: 'gymnastics-legends',
    title: 'Gymnastics Legends',
    category: 'Olympics',
    description: 'Perfect tens, a vault on one ankle and the stars of the Olympic floor.',
    coverImageId: 'a1',
    load: () => import('./quiz-sets/gymnastics-legends.ts'),
  },
  {
    slug: 'figure-skating',
    title: 'Figure Skating',
    category: 'Olympics',
    description: 'Triple jumps, Bolero and the Battle of the Brians on Olympic ice.',
    coverImageId: '21',
    load: () => import('./quiz-sets/figure-skating.ts'),
  },
  {
    slug: 'european-championship',
    title: 'European Championship',
    category: 'Soccer',
    description: 'A coin toss, the Panenka and Greece\'s shock: the story of the Euros.',
    coverImageId: 'e14',
    load: () => import('./quiz-sets/european-championship.ts'),
  },
  {
    slug: 'soccer-legends',
    title: 'Soccer Legends',
    category: 'Soccer',
    description: 'Pelé, Puskás, Cruyff, Yashin and the greatest players of the game.',
    coverImageId: '7',
    load: () => import('./quiz-sets/soccer-legends.ts'),
  },
  {
    slug: 'team-names-and-mascots',
    title: 'Team Names & Mascots',
    category: 'Mixed',
    description: 'Trolley dodgers, meatpackers and a big green Phanatic: where the names came from.',
    coverImageId: 'us-story-209',
    load: () => import('./quiz-sets/team-names-and-mascots.ts'),
  },
  {
    slug: 'all-star-games',
    title: 'All-Star Games',
    category: 'Mixed',
    description: 'Ruth\'s first homer, Hubbell\'s five strikeouts and the best of the midsummer classics.',
    coverImageId: 'us-story-201',
    load: () => import('./quiz-sets/all-star-games.ts'),
  },
  {
    slug: 'stolen-base-legends',
    title: 'Stolen Base Legends',
    category: 'Baseball',
    description: 'Rickey, Brock, Wills and the speedsters who turned a walk into a double.',
    coverImageId: 'us-venue-056',
    load: () => import('./quiz-sets/stolen-base-legends.ts'),
  },
  {
    slug: 'cy-young-award',
    title: 'Cy Young Award',
    category: 'Baseball',
    description: 'The aces who won pitching\'s top prize, from Newcombe to the modern era.',
    coverImageId: 'us-story-237',
    load: () => import('./quiz-sets/cy-young-award.ts'),
  },
  {
    slug: 'wide-receiver-greats',
    title: 'Wide Receiver Greats',
    category: 'Football',
    description: 'Rice, Moss, Megatron and the pass catchers who rewrote the record book.',
    coverImageId: 'us-story-006',
    load: () => import('./quiz-sets/wide-receiver-greats.ts'),
  },
  {
    slug: 'super-bowl-mvps',
    title: 'Super Bowl MVPs',
    category: 'Football',
    description: 'The stars who shone brightest on the biggest stage in football.',
    coverImageId: 'us-venue-240',
    load: () => import('./quiz-sets/super-bowl-mvps.ts'),
  },
  {
    slug: 'monday-night-football',
    title: 'Monday Night Football',
    category: 'Football',
    description: 'Cosell, Meredith and the prime-time games that made Monday special.',
    coverImageId: 'us-venue-411',
    load: () => import('./quiz-sets/monday-night-football.ts'),
  },
  {
    slug: 'big-man-legends',
    title: 'Big Man Legends',
    category: 'Basketball',
    description: 'Wilt, Kareem, Shaq and the giants who ruled the paint.',
    coverImageId: 'us-venue-057',
    load: () => import('./quiz-sets/big-man-legends.ts'),
  },
  {
    slug: 'three-point-shooters',
    title: 'Three-Point Shooters',
    category: 'Basketball',
    description: 'From the first three to Curry\'s range: the game\'s deadliest shooters.',
    coverImageId: 'us-venue-061',
    load: () => import('./quiz-sets/three-point-shooters.ts'),
  },
  {
    slug: 'slam-dunk-contest',
    title: 'Slam Dunk Contest',
    category: 'Basketball',
    description: 'Free-throw-line takeoffs, a between-the-legs classic and the night\'s best flights.',
    coverImageId: 'us-venue-065',
    load: () => import('./quiz-sets/slam-dunk-contest.ts'),
  },
  {
    slug: 'hockey-captains',
    title: 'Hockey Captains',
    category: 'Hockey',
    description: 'The Rocket, Messier, Yzerman and the leaders who wore the C.',
    coverImageId: 'us-venue-069',
    load: () => import('./quiz-sets/hockey-captains.ts'),
  },
  {
    slug: 'playoff-overtime-hockey',
    title: 'Playoff Overtime Hockey',
    category: 'Hockey',
    description: 'Sudden death in spring: the overtime goals that decided series and Cups.',
    coverImageId: 'us-venue-059',
    load: () => import('./quiz-sets/playoff-overtime-hockey.ts'),
  },
  {
    slug: 'monaco-grand-prix',
    title: 'Monaco Grand Prix',
    category: 'Racing',
    description: 'Tight corners, the tunnel and the kings of the streets of Monte Carlo.',
    coverImageId: '23',
    load: () => import('./quiz-sets/monaco-grand-prix.ts'),
  },
  {
    slug: 'racing-families',
    title: 'Racing Families',
    category: 'Racing',
    description: 'Pettys, Unsers, Andrettis and the dynasties that kept it in the family.',
    coverImageId: 'us-venue-110',
    load: () => import('./quiz-sets/racing-families.ts'),
  },
  {
    slug: 'the-open-championship',
    title: 'The Open Championship',
    category: 'Golf & Tennis',
    description: 'Links golf, the Claret Jug and the oldest major in the game.',
    coverImageId: 'us-story-232',
    load: () => import('./quiz-sets/the-open-championship.ts'),
  },
  {
    slug: 'french-open',
    title: 'French Open',
    category: 'Golf & Tennis',
    description: 'Red clay at Roland Garros and the champions who mastered it.',
    coverImageId: 's103',
    load: () => import('./quiz-sets/french-open.ts'),
  },
  {
    slug: 'copa-america',
    title: 'Copa América',
    category: 'Soccer',
    description: 'South America\'s championship, from 1916 to Messi\'s first title.',
    coverImageId: '7',
    load: () => import('./quiz-sets/copa-america.ts'),
  },
  {
    slug: 'olympic-basketball',
    title: 'Olympic Basketball',
    category: 'Olympics',
    description: 'The Dream Team, Munich 1972 and a century of hoops at the Games.',
    coverImageId: '18',
    load: () => import('./quiz-sets/olympic-basketball.ts'),
  },
  {
    slug: 'alpine-skiing',
    title: 'Alpine Skiing',
    category: 'Olympics',
    description: 'Downhill daredevils, slalom stars and the medals won on the mountain.',
    coverImageId: 'us-story-003',
    load: () => import('./quiz-sets/alpine-skiing.ts'),
  },
  {
    slug: 'ballon-dor',
    title: 'Ballon d\'Or',
    category: 'Soccer',
    description: 'The golden ball and the players crowned the best in the world.',
    coverImageId: '2',
    load: () => import('./quiz-sets/ballon-dor.ts'),
  },
  {
    slug: 'two-sport-stars',
    title: 'Two-Sport Stars',
    category: 'Mixed',
    description: 'Bo, Deion and the athletes who starred in more than one game.',
    coverImageId: 'us-story-219',
    load: () => import('./quiz-sets/two-sport-stars.ts'),
  },
  {
    slug: 'blockbuster-trades',
    title: 'Blockbuster Trades',
    category: 'Mixed',
    description: 'The deals that changed franchises, from Babe Ruth to the Great One.',
    coverImageId: 'us-story-020',
    load: () => import('./quiz-sets/blockbuster-trades.ts'),
  },
];

export function getQuizInfo(slug: string | undefined): QuizInfo | undefined {
  return QUIZ_CATALOG.find((quiz) => quiz.slug === slug);
}

/** A quiz with its questions, or undefined when there is no such quiz. */
export async function loadQuiz(slug: string | undefined): Promise<Quiz | undefined> {
  const info = getQuizInfo(slug);
  if (!info) return undefined;
  const { load, ...rest } = info;
  const { default: questions } = await load();
  return { ...rest, questions };
}

export function quizImage(imageId: string): QuizImage | undefined {
  return questionImages[imageId];
}

/** Points for a finished quiz played without lifelines, given the right answers. */
export function quizScore(correct: number): number {
  return Math.max(0, Math.min(10, correct)) * POINTS_PER_QUESTION;
}

/** A one-line verdict for the results screen. */
export function quizVerdict(correct: number, total: number): string {
  const share = total > 0 ? correct / total : 0;
  if (share === 1) return 'Perfect score. Hall of Fame stuff.';
  if (share >= 0.8) return 'All-Star performance.';
  if (share >= 0.6) return 'Solid starter.';
  if (share >= 0.4) return 'Bench player, for now.';
  return 'Rookie season. Run it back.';
}
