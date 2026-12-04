import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'slam-01',
    question: 'What does Wimbledon require players to wear on court?',
    options: ['Almost entirely white clothing', 'A collared shirt', 'Their national colours', 'Long trousers for men'],
    answer: 0,
    explanation:
      'The all-white rule dates back to the Victorian era and is strictly enforced, down to undergarments and the soles of shoes.',
    imageId: '9',
  },
  {
    id: 'slam-02',
    question: 'How many French Open singles titles did Rafael Nadal win?',
    options: ['10', '12', '14', '16'],
    answer: 2,
    explanation:
      'Nadal won his first in 2005 at age 19 and his last in 2022. His career record at Roland-Garros was 112 wins and only 4 losses.',
    imageId: 's103',
  },
  {
    id: 'slam-03',
    question: 'Who was Roland Garros, the man the French Open venue is named after?',
    options: ['A tennis champion', 'A pioneering aviator', 'A French president', 'The stadium architect'],
    answer: 1,
    explanation:
      'In 1913 Garros made the first non-stop flight across the Mediterranean. He was killed in aerial combat in 1918, a decade before the stadium opened.',
    imageId: '29',
  },
  {
    id: 'slam-04',
    question: 'Arthur Ashe won the first US Open of the Open Era in which year?',
    options: ['1965', '1968', '1971', '1975'],
    answer: 1,
    explanation:
      'Ashe won as an amateur, so he could not take the prize money. He was the first Black man to win a Grand Slam singles title.',
    imageId: 's102',
  },
  {
    id: 'slam-05',
    question: 'Where was the US Open played in 1977, the year before it moved to Flushing Meadows?',
    options: ['Newport Casino', 'Longwood Cricket Club', 'Merion Cricket Club', 'West Side Tennis Club'],
    answer: 3,
    explanation:
      'The club in Forest Hills, Queens, hosted the championships for decades and switched from grass to clay courts in 1975.',
    imageId: 'us-venue-049',
  },
  {
    id: 'slam-06',
    question: 'Before moving to Melbourne Park in 1988, the Australian Open was played on grass at which club?',
    options: ['Kooyong', 'White City', 'Memorial Drive', 'Milton'],
    answer: 0,
    explanation:
      'The move from Kooyong to Melbourne Park also switched the tournament from grass to hard courts. Its main stadium was the first at a major with a retractable roof.',
    imageId: '10',
  },
  {
    id: 'slam-07',
    question: 'Rod Laver won the calendar-year Grand Slam in 1962 and which other year?',
    options: ['1964', '1967', '1969', '1971'],
    answer: 2,
    explanation:
      'He is the only singles player to win all four majors in one season twice. The main stadium at the Australian Open is named after him.',
    imageId: 's104',
  },
  {
    id: 'slam-08',
    question: 'In 1988, who won all four majors and Olympic gold to complete the Golden Slam?',
    options: ['Martina Navratilova', 'Chris Evert', 'Monica Seles', 'Steffi Graf'],
    answer: 3,
    explanation:
      'Graf took the gold medal at the Seoul Olympics, where tennis had just returned as a full medal sport for the first time since 1924.',
    imageId: 'e31',
  },
  {
    id: 'slam-09',
    question: 'In which year was the retractable roof over Wimbledon\'s Centre Court first used during the Championships?',
    options: ['2001', '2005', '2009', '2013'],
    answer: 2,
    explanation:
      'It first closed during a fourth-round match between Amélie Mauresmo and Dinara Safina. No. 1 Court got a roof of its own in 2019.',
    imageId: 's101',
  },
  {
    id: 'slam-10',
    question: 'Who holds the record for most Wimbledon singles titles, with nine?',
    options: ['Serena Williams', 'Martina Navratilova', 'Roger Federer', 'Steffi Graf'],
    answer: 1,
    explanation:
      'Navratilova won six in a row from 1982 to 1987 and her ninth in 1990 at age 33. Federer holds the men\'s record with eight.',
    imageId: 'us-athlete-102',
  },
];

export default questions;
