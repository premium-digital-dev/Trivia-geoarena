import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'feud-01',
    question: 'Which Red Sox owner sold Babe Ruth to the Yankees after the 1919 season?',
    options: ['Tom Yawkey', 'Jacob Ruppert', 'Harry Frazee', 'Charles Comiskey'],
    answer: 2,
    explanation:
      'The deal was worth $100,000 in cash. Boston did not win another World Series until 2004, a drought fans blamed on the "Curse of the Bambino".',
    imageId: '17',
  },
  {
    id: 'feud-02',
    question: 'The 2004 Red Sox beat the Yankees in the ALCS, the first time a baseball team won a best-of-seven series after trailing by what?',
    options: ['2-0', '3-1', '3-0', '3-2'],
    answer: 2,
    explanation:
      'Dave Roberts\' stolen base in the ninth inning of Game 4 sparked the comeback. Boston finished it with a Game 7 rout at Yankee Stadium.',
    imageId: '12',
  },
  {
    id: 'feud-03',
    question: 'Which city has hosted the Army-Navy Game more often than any other?',
    options: ['Philadelphia', 'Baltimore', 'New York', 'Annapolis'],
    answer: 0,
    explanation:
      'The first game was played at West Point in 1890. Philadelphia sits roughly halfway between the two academies, though the game has also gone to places like MetLife Stadium.',
    imageId: 'us-venue-015',
  },
  {
    id: 'feud-04',
    question: 'After the Army-Navy Game, both teams stand together for both alma maters. Whose is sung first?',
    options: ['The winning team\'s', 'The losing team\'s', 'The home team\'s', 'Always Navy\'s'],
    answer: 1,
    explanation:
      'That is why players talk about wanting to "sing second". Franklin Field in Philadelphia hosted the game for decades.',
    imageId: 'us-story-233',
  },
  {
    id: 'feud-05',
    question: 'The "Ten-Year War" of 1969-78 pitted Ohio State\'s Woody Hayes against which Michigan coach?',
    options: ['Lloyd Carr', 'Fielding Yost', 'Gary Moeller', 'Bo Schembechler'],
    answer: 3,
    explanation:
      'In 1969 Schembechler\'s first Michigan team upset Hayes\' unbeaten, top-ranked Buckeyes 24-12 in Ann Arbor. Hayes had once coached him at Miami of Ohio.',
    imageId: '27',
  },
  {
    id: 'feud-06',
    question: 'Duke and North Carolina meet twice a season on "Tobacco Road". Roughly how far apart are their campuses?',
    options: ['About 8 miles', 'About 30 miles', 'About 60 miles', 'About 100 miles'],
    answer: 0,
    explanation:
      'Durham and Chapel Hill are close neighbours in North Carolina\'s Research Triangle. Duke plays its home games at Cameron Indoor Stadium, opened in 1940.',
    imageId: 'us-athlete-114',
  },
  {
    id: 'feud-07',
    question: 'Before 1985, the Lakers had met the Celtics in the Finals eight times. How many of those series did they win?',
    options: ['One', 'Two', 'Three', 'None'],
    answer: 3,
    explanation:
      'The Lakers finally beat Boston in 1985, clinching the title in Game 6 at Boston Garden. Kareem Abdul-Jabbar was named Finals MVP.',
    imageId: 'us-venue-059',
  },
  {
    id: 'feud-08',
    question: 'Which Maple Leafs captain lifted the Stanley Cup after Toronto beat Montreal in the 1967 final?',
    options: ['Dave Keon', 'George Armstrong', 'Tim Horton', 'Frank Mahovlich'],
    answer: 1,
    explanation:
      'Armstrong scored an empty-net goal to seal Game 6. It was the last final before the league doubled in size, and Keon won the Conn Smythe Trophy.',
    imageId: 'e29',
  },
  {
    id: 'feud-09',
    question: 'When the Packers and Bears first met in 1921, the Chicago team played under what name?',
    options: ['Cardinals', 'Staleys', 'Tigers', 'Bulldogs'],
    answer: 1,
    explanation:
      'Chicago won that first game 20-0. George Halas renamed his team the Bears in 1922, and the series is now the most-played in the league.',
    imageId: 'us-venue-026',
  },
  {
    id: 'feud-10',
    question: 'In 1968 unbeaten Harvard scored 16 points in the last 42 seconds against unbeaten Yale. What was the final score?',
    options: ['21-21', '28-27', '14-14', '29-29'],
    answer: 3,
    explanation:
      'The game was played at Harvard Stadium. The Harvard Crimson\'s famous headline read "Harvard Beats Yale 29-29".',
    imageId: 'us-story-236',
  },
];

export default questions;
