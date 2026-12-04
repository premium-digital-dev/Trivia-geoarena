import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'rival-01',
    question: 'In the 1980 Wimbledon final, John McEnroe won a famous fourth-set tiebreak against Björn Borg by what score?',
    options: ['16-14', '18-16', '20-18', '12-10'],
    answer: 1,
    explanation:
      'McEnroe saved five match points in the tiebreak, but Borg took the fifth set 8-6 for his fifth straight Wimbledon title.',
    imageId: 's101',
  },
  {
    id: 'rival-02',
    question: 'Björn Borg and John McEnroe finished their rivalry with what head-to-head record?',
    options: ['7-7', '8-6 to Borg', '9-5 to McEnroe', '10-4 to Borg'],
    answer: 0,
    explanation:
      'They met in four Grand Slam finals in 1980 and 1981, and McEnroe won three of them. Borg left the tour soon after losing the 1981 US Open final.',
    imageId: 'us-athlete-102',
  },
  {
    id: 'rival-03',
    question: 'Chris Evert and Martina Navratilova played each other how many times in their careers?',
    options: ['50', '60', '80', '100'],
    answer: 2,
    explanation:
      'Navratilova finished ahead 43-37. Evert won most of their early meetings, Navratilova most of the later ones.',
    imageId: 's103',
  },
  {
    id: 'rival-04',
    question: 'Chris Evert, Navratilova\'s great rival, once won how many matches in a row on clay?',
    options: ['56', '81', '200', '125'],
    answer: 3,
    explanation:
      'The streak ran from 1973 to 1979 and ended when Tracy Austin beat her at the Italian Open in Rome.',
    imageId: 's105',
  },
  {
    id: 'rival-05',
    question: 'Pete Sampras beat Andre Agassi in their 2001 US Open quarterfinal without either player doing what?',
    options: ['Breaking serve', 'Winning a tiebreak', 'Hitting an ace', 'Saving a match point'],
    answer: 0,
    explanation:
      'All four sets went to tiebreaks, and Sampras won 6-7, 7-6, 7-6, 7-6. The night match is remembered as one of the best ever played in New York.',
    imageId: 's102',
  },
  {
    id: 'rival-06',
    question: 'Pete Sampras won the 2002 US Open final and never played another professional match. Whom did he beat?',
    options: ['Lleyton Hewitt', 'Andre Agassi', 'Marat Safin', 'Andy Roddick'],
    answer: 1,
    explanation:
      'It was his 14th Grand Slam singles title, a men\'s record at the time. He announced his retirement a year later at the next US Open.',
    imageId: 'us-story-223',
  },
  {
    id: 'rival-07',
    question: 'Rafael Nadal beat Roger Federer in the 2008 Wimbledon final by what score in the fifth set?',
    options: ['6-4', '7-5', '8-6', '9-7'],
    answer: 3,
    explanation:
      'After rain delays the match lasted 4 hours 48 minutes and ended in near darkness. It stopped Federer\'s run of five straight Wimbledon titles.',
    imageId: '9',
  },
  {
    id: 'rival-08',
    question: 'Roger Federer\'s five-set win over Rafael Nadal in the 2017 Australian Open final was his which Grand Slam singles title?',
    options: ['17th', '18th', '19th', '20th'],
    answer: 1,
    explanation:
      'Federer was 35 and returning from six months out with a knee injury. He came back from a break down in the fifth set.',
    imageId: 's104',
  },
  {
    id: 'rival-09',
    question: 'Billie Jean King beat Bobby Riggs in the 1973 "Battle of the Sexes" at the Houston Astrodome. What was the score?',
    options: ['6-4, 6-3, 6-3', '6-2, 6-1, 6-2', '7-5, 6-4, 6-4', '6-3, 7-6, 6-4'],
    answer: 0,
    explanation:
      'King took the $100,000 winner-take-all prize. She had been carried into the arena on a litter, while Riggs arrived in a rickshaw.',
    imageId: 'us-venue-408',
  },
  {
    id: 'rival-10',
    question: 'Before facing Billie Jean King, Bobby Riggs beat which women\'s star in the 1973 "Mother\'s Day Massacre"?',
    options: ['Chris Evert', 'Evonne Goolagong', 'Margaret Court', 'Virginia Wade'],
    answer: 2,
    explanation:
      'Riggs, then 55, beat the Australian 6-2, 6-1 in Ramona, California. His win raised the stakes for his match against King that September.',
    imageId: 'us-venue-131',
  },
];

export default questions;
