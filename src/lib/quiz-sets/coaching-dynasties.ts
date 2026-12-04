import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'coach-01',
    question: 'Vince Lombardi\'s Packers won the first Super Bowl in January 1967. Which team did they beat?',
    options: ['Oakland Raiders', 'Kansas City Chiefs', 'New York Jets', 'Buffalo Bills'],
    answer: 1,
    explanation:
      'Green Bay won 35-10 at the Los Angeles Memorial Coliseum. The Super Bowl trophy was named after Lombardi following his death in 1970.',
    imageId: 'us-venue-026',
  },
  {
    id: 'coach-02',
    question: 'Don Shula\'s 1972 Dolphins completed a perfect 17-0 season by beating which team in Super Bowl VII?',
    options: ['Minnesota Vikings', 'Dallas Cowboys', 'Washington', 'Los Angeles Rams'],
    answer: 2,
    explanation:
      'Miami won 14-7 at the Los Angeles Memorial Coliseum. Shula retired in 1995 with 347 wins as an NFL head coach.',
    imageId: 'us-venue-007',
  },
  {
    id: 'coach-03',
    question: 'George Halas, who coached the Bears in four separate stints over 40 seasons, was known by what nickname?',
    options: ['Iron Mike', 'The General', 'Papa Bear', 'Mr. Football'],
    answer: 2,
    explanation:
      'He won six league titles as the team\'s coach. The Bears played their home games at Wrigley Field for half a century, until 1970.',
    imageId: 'us-venue-030',
  },
  {
    id: 'coach-04',
    question: 'Paul "Bear" Bryant retired from Alabama in 1982 with how many wins, then a major college record?',
    options: ['315', '304', '329', '323'],
    answer: 3,
    explanation:
      'He passed Amos Alonzo Stagg\'s mark of 314 with a win over Auburn at Birmingham\'s Legion Field in 1981. Bryant died just weeks after his final game.',
    imageId: 'us-athlete-109',
  },
  {
    id: 'coach-05',
    question: 'Which sportswriter nicknamed Knute Rockne\'s 1924 Notre Dame backfield the "Four Horsemen"?',
    options: ['Grantland Rice', 'Damon Runyon', 'Ring Lardner', 'Red Smith'],
    answer: 0,
    explanation:
      'He wrote the famous lead after Notre Dame beat Army at the Polo Grounds in October 1924. The Irish went unbeaten that season and won the national title.',
    imageId: 'us-venue-134',
  },
  {
    id: 'coach-06',
    question: 'Behind the "Steel Curtain" defense, how many Super Bowls did Chuck Noll\'s Steelers win in the 1970s?',
    options: ['3', '4', '2', '5'],
    answer: 1,
    explanation:
      'They won Super Bowls IX, X, XIII and XIV, all within six seasons. Defensive tackle "Mean" Joe Greene anchored the Steel Curtain.',
    imageId: 'us-venue-405',
  },
  {
    id: 'coach-07',
    question: 'Bill Walsh\'s 49ers won three Super Bowls in the 1980s with a short, timing-based passing system known as what?',
    options: ['Run and shoot', 'Air Coryell', 'Wishbone', 'West Coast offense'],
    answer: 3,
    explanation:
      'Walsh won Super Bowls XVI, XIX and XXIII before stepping down. His successor George Seifert added another title the very next season.',
    imageId: 'us-story-006',
  },
  {
    id: 'coach-08',
    question: 'Tom Landry coached the Dallas Cowboys from their first season in 1960 for how many seasons?',
    options: ['29', '25', '33', '21'],
    answer: 0,
    explanation:
      'The coach in the trademark fedora won two Super Bowls. He was fired in 1989, soon after Jerry Jones bought the team.',
    imageId: 'us-venue-410',
  },
  {
    id: 'coach-09',
    question: 'Which coach gave his name to the Cleveland Browns when the team was founded in 1946?',
    options: ['Blanton Collier', 'Paul Brown', 'Weeb Ewbank', 'Steve Owen'],
    answer: 1,
    explanation:
      'After being fired by Cleveland, he founded the Cincinnati Bengals in 1968. Cincinnati\'s riverfront stadium carried his name until 2022.',
    imageId: 'us-venue-018',
  },
  {
    id: 'coach-10',
    question: 'Joe Gibbs won three Super Bowls with Washington, each with a different starting quarterback. Which of these was NOT one of them?',
    options: ['Joe Theismann', 'Doug Williams', 'Sonny Jurgensen', 'Mark Rypien'],
    answer: 2,
    explanation:
      'Gibbs won Super Bowls XVII, XXII and XXVI. Jurgensen had retired in 1974, years before Gibbs arrived in Washington in 1981.',
    imageId: 'us-venue-412',
  },
];

export default questions;
