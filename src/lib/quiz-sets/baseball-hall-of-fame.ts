import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'hof-01',
    question: 'In which year did the National Baseball Hall of Fame and Museum open its doors?',
    options: ['1919', '1939', '1946', '1961'],
    answer: 1,
    explanation:
      'It was dedicated on June 12, 1939, timed to the supposed centennial of baseball, based on the myth that Abner Doubleday invented the game in Cooperstown in 1839.',
    imageId: 'us-story-237',
  },
  {
    id: 'hof-02',
    question: 'Who received the most votes in the Hall of Fame\'s first election in 1936?',
    options: ['Ty Cobb', 'Babe Ruth', 'Honus Wagner', 'Walter Johnson'],
    answer: 0,
    explanation:
      'Cobb was named on 222 of 226 ballots, seven more than Ruth and Wagner. Christy Mathewson and Walter Johnson completed the first class of five.',
    imageId: 'us-venue-037',
  },
  {
    id: 'hof-03',
    question: 'Roberto Clemente was elected in 1973 without the usual five-year wait. What led to the special election?',
    options: ['His 3,000th hit in his final game', 'A petition signed by every player', 'His death in a plane crash on a relief flight', 'A new rule for Latin American players'],
    answer: 2,
    explanation:
      'Clemente died on New Year\'s Eve 1972 while flying aid to earthquake-hit Nicaragua. He became the first Latin American-born player in the Hall.',
    imageId: 'us-story-204',
  },
  {
    id: 'hof-04',
    question: 'In 2019, who became the first player elected unanimously by the baseball writers?',
    options: ['Derek Jeter', 'Ken Griffey Jr.', 'Tom Seaver', 'Mariano Rivera'],
    answer: 3,
    explanation:
      'The closer was named on all 425 ballots. Griffey had held the record at 99.3 percent, and Jeter fell one vote short of unanimity a year later.',
    imageId: '12',
  },
  {
    id: 'hof-05',
    question: 'Which Hall of Famer was the last major leaguer to bat .400 over a full season, in 1941?',
    options: ['Joe DiMaggio', 'Ted Williams', 'Stan Musial', 'Rogers Hornsby'],
    answer: 1,
    explanation:
      'He finished at .406 after refusing to sit out the season-ending doubleheader and going 6-for-8. No one has reached .400 since.',
    imageId: '17',
  },
  {
    id: 'hof-06',
    question: 'Which pitcher holds the major-league record of 511 career wins?',
    options: ['Walter Johnson', 'Christy Mathewson', 'Pete Alexander', 'Cy Young'],
    answer: 3,
    explanation:
      'He also pitched the first game of the first modern World Series in 1903, at Boston\'s Huntington Avenue Grounds. The annual pitching award is named after him.',
    imageId: 'us-story-202',
  },
  {
    id: 'hof-07',
    question: 'Hank Aaron hit his record-breaking 715th home run in Atlanta in 1974. Which pitcher gave it up?',
    options: ['Al Downing', 'Don Sutton', 'Tom Seaver', 'Jack Billingham'],
    answer: 0,
    explanation:
      'Aaron passed Babe Ruth with a shot off the Dodgers\' Downing on April 8, 1974. Billingham of the Reds had given up No. 714 in Cincinnati four days earlier.',
    imageId: 'us-story-222',
  },
  {
    id: 'hof-08',
    question: 'In 1995 Cal Ripken Jr. broke whose record for consecutive games played?',
    options: ['Everett Scott', 'Joe DiMaggio', 'Lou Gehrig', 'Ty Cobb'],
    answer: 2,
    explanation:
      'Game No. 2,131 came at Camden Yards on September 6, 1995. Ripken kept going until 2,632 straight games before sitting out in 1998.',
    imageId: 'us-venue-048',
  },
  {
    id: 'hof-09',
    question: 'In 1971, who became the first player inducted mainly for his career in the Negro Leagues?',
    options: ['Josh Gibson', 'Satchel Paige', 'Buck Leonard', 'Cool Papa Bell'],
    answer: 1,
    explanation:
      'The pitcher finally reached the majors in 1948 at the age of 42 and helped Cleveland win the World Series that year.',
    imageId: 'us-story-203',
  },
  {
    id: 'hof-10',
    question: 'Nolan Ryan holds the major-league record for career no-hitters. How many did he throw?',
    options: ['4', '5', '7', '9'],
    answer: 2,
    explanation:
      'Four of them came with the California Angels, and the last in 1991 at age 44. He also retired with a record 5,714 strikeouts.',
    imageId: 'us-venue-047',
  },
];

export default questions;
