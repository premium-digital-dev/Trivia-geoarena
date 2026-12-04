import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'wimb-01',
    question: 'John Isner beat Nicolas Mahut in the longest match in tennis history in 2010. What was the score of the fifth set?',
    options: ['59-57', '68-66', '70-68', '74-72'],
    answer: 2,
    explanation:
      'The first-round match lasted 11 hours and 5 minutes over three days. Wimbledon finally brought in a final-set tiebreak in 2019.',
    imageId: '9',
  },
  {
    id: 'wimb-02',
    question: 'In 1985, 17-year-old Boris Becker became the youngest men\'s champion at Wimbledon. Whom did he beat in the final?',
    options: ['Ivan Lendl', 'Kevin Curren', 'John McEnroe', 'Stefan Edberg'],
    answer: 1,
    explanation:
      'Becker was also the first unseeded man to win the title. He won it again in 1986 and 1989.',
    imageId: 's101',
  },
  {
    id: 'wimb-03',
    question: 'A year before her 1957 Wimbledon win, Althea Gibson became the first Black player to win a Grand Slam singles title. Which one?',
    options: ['US Championships', 'Australian Championships', 'French Championships', 'Italian Championships'],
    answer: 2,
    explanation:
      'Gibson then won both Wimbledon and the US Championships at Forest Hills in 1957 and again in 1958.',
    imageId: 'us-story-223',
  },
  {
    id: 'wimb-04',
    question: 'Martina Navratilova won her record ninth Wimbledon singles title in 1990 by beating whom in the final?',
    options: ['Steffi Graf', 'Monica Seles', 'Gabriela Sabatini', 'Zina Garrison'],
    answer: 3,
    explanation:
      'Navratilova was 33, and the win took her past Helen Wills Moody\'s old record of eight Wimbledon singles titles.',
    imageId: 'us-athlete-102',
  },
  {
    id: 'wimb-05',
    question: 'Björn Borg\'s 1980 Wimbledon final win over John McEnroe gave him how many titles in a row there?',
    options: ['Three', 'Four', 'Five', 'Six'],
    answer: 2,
    explanation:
      'Borg won every Wimbledon from 1976 to 1980, and he also won the French Open six times on the clay of Roland Garros.',
    imageId: 's103',
  },
  {
    id: 'wimb-06',
    question: 'Which treat is the traditional snack of the Wimbledon Championships?',
    options: ['Fish and chips', 'Strawberries and cream', 'Scones with jam', 'Lemon sorbet'],
    answer: 1,
    explanation:
      'The pairing has been served since the early years of the tournament, and the strawberries traditionally come from farms in Kent.',
    imageId: 's105',
  },
  {
    id: 'wimb-07',
    question: 'What were players traditionally expected to do toward the Royal Box when walking on or off Centre Court?',
    options: ['Bow or curtsy', 'Raise their racket', 'Remove their caps and wave', 'Stop and applaud'],
    answer: 0,
    explanation:
      'The All England Club dropped the rule in 2003, keeping it only for when the Queen or the Prince of Wales was in the box.',
    imageId: 'a4',
  },
  {
    id: 'wimb-08',
    question: 'Until 2022, what was special about the middle Sunday of the Wimbledon fortnight?',
    options: ['Only doubles matches were played', 'It was a rest day with no play', 'Entry to the grounds was free', 'Only junior matches were played'],
    answer: 1,
    explanation:
      'Rain had forced play onto it only four times, in 1991, 1997, 2004 and 2016. Since 2022 it has been a regular day of play.',
    imageId: 's104',
  },
  {
    id: 'wimb-09',
    question: 'Who won the very first Wimbledon Championships in 1877?',
    options: ['William Renshaw', 'Frank Hadow', 'Ernest Renshaw', 'Spencer Gore'],
    answer: 3,
    explanation:
      'The first tournament had only a men\'s singles event, played at the club\'s original grounds on Worple Road. Women\'s singles began in 1884.',
    imageId: 's102',
  },
  {
    id: 'wimb-10',
    question: 'In 2001, who became the first wild card to win the Wimbledon men\'s singles title?',
    options: ['Pat Rafter', 'Tim Henman', 'Goran Ivanisevic', 'Andre Agassi'],
    answer: 2,
    explanation:
      'Ranked 125th, he beat Pat Rafter in a five-set final that was played on a Monday because of rain.',
    imageId: 'us-venue-131',
  },
];

export default questions;
