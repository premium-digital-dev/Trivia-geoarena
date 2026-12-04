import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'series-01',
    question: 'In 2004 the Boston Red Sox won their first World Series since 1918. Which team did they sweep?',
    options: ['St. Louis Cardinals', 'Colorado Rockies', 'Houston Astros', 'Atlanta Braves'],
    answer: 0,
    explanation:
      'They clinched in St. Louis just days after becoming the first team to win a best-of-seven series from 3-0 down, against the Yankees in the ALCS.',
    imageId: 'us-venue-409',
  },
  {
    id: 'series-02',
    question: 'Game 7 of the 2016 World Series in Cleveland, won by the Cubs, was halted before the 10th inning by what?',
    options: ['A power outage', 'A rain delay', 'A fan on the field', 'A broken light tower'],
    answer: 1,
    explanation:
      'After a 17-minute rain delay the Cubs scored twice in the 10th and won 8-7, ending a drought that stretched back to 1908.',
    imageId: 'us-venue-036',
  },
  {
    id: 'series-03',
    question: 'Game 3 of the 1989 World Series at Candlestick Park was postponed for ten days by what?',
    options: ['A blackout', 'A players\' strike', 'An earthquake', 'Thick fog'],
    answer: 2,
    explanation:
      'The magnitude 6.9 Loma Prieta earthquake struck minutes before first pitch on October 17. When play resumed, Oakland finished a sweep of the Giants.',
    imageId: 'us-story-006',
  },
  {
    id: 'series-04',
    question: 'Who pitched the only perfect game in World Series history, in 1956?',
    options: ['Whitey Ford', 'Sandy Koufax', 'Bob Gibson', 'Don Larsen'],
    answer: 3,
    explanation:
      'Larsen beat the Brooklyn Dodgers 2-0 in Game 5 at Yankee Stadium, using only 97 pitches. It remains the only no-hitter ever thrown in a World Series.',
    imageId: 'us-story-209',
  },
  {
    id: 'series-05',
    question: 'Who ended Game 7 of the 1960 World Series with a walk-off home run at Forbes Field?',
    options: ['Roberto Clemente', 'Bill Mazeroski', 'Willie Stargell', 'Dick Groat'],
    answer: 1,
    explanation:
      'His homer in the bottom of the ninth gave Pittsburgh a 10-9 win over the Yankees. It was the first World Series ever to end on a home run.',
    imageId: 'us-story-204',
  },
  {
    id: 'series-06',
    question: 'Which Toronto slugger won the 1993 World Series with a walk-off home run against Philadelphia?',
    options: ['Roberto Alomar', 'Paul Molitor', 'Joe Carter', 'John Olerud'],
    answer: 2,
    explanation:
      'Carter hit a three-run homer off Mitch Williams in Game 6. It gave the Blue Jays a second straight title and was only the second Series to end on a home run.',
    imageId: 'us-venue-407',
  },
  {
    id: 'series-07',
    question: 'Kirk Gibson\'s limping pinch-hit home run won Game 1 of the 1988 World Series. Which closer gave it up?',
    options: ['Goose Gossage', 'Lee Smith', 'Dave Righetti', 'Dennis Eckersley'],
    answer: 3,
    explanation:
      'Gibson could barely walk on two injured legs, yet hit a full-count slider out with two outs in the ninth. It was his only at-bat of the Series, which the Dodgers won.',
    imageId: 'us-venue-029',
  },
  {
    id: 'series-08',
    question: 'In Game 6 of the 1986 World Series at Shea Stadium, Mookie Wilson\'s ground ball rolled through whose legs?',
    options: ['Bill Buckner', 'Wade Boggs', 'Jim Rice', 'Dwight Evans'],
    answer: 0,
    explanation:
      'The error let the Mets score the winning run in the 10th inning. They won Game 7 two nights later, extending Boston\'s long title drought.',
    imageId: 'us-story-008',
  },
  {
    id: 'series-09',
    question: 'Who pitched all ten innings of a 1-0 win in Game 7 of the 1991 World Series?',
    options: ['John Smoltz', 'Jack Morris', 'Kevin Tapani', 'Tom Glavine'],
    answer: 1,
    explanation:
      'Morris outlasted Atlanta at the Metrodome until Gene Larkin\'s single won it for Minnesota. Both teams had finished last the season before.',
    imageId: 'us-story-222',
  },
  {
    id: 'series-10',
    question: 'Which Cubs pitcher gave up Babe Ruth\'s legendary "called shot" home run in the 1932 World Series?',
    options: ['Guy Bush', 'Lon Warneke', 'Charlie Root', 'Pat Malone'],
    answer: 2,
    explanation:
      'The homer came in Game 3 at Wrigley Field. Whether Ruth really pointed to center field first is still debated, but the Yankees swept the series.',
    imageId: 'us-venue-030',
  },
];

export default questions;
