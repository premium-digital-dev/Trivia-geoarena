import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'box-01',
    question: 'In which city did Muhammad Ali beat George Foreman in the 1974 "Rumble in the Jungle"?',
    options: ['Lagos', 'Kinshasa', 'Manila', 'Kuala Lumpur'],
    answer: 1,
    explanation:
      'Ali leaned on the ropes and let Foreman punch himself out, a tactic he called the rope-a-dope. He knocked Foreman out in the eighth round to regain the title.',
    imageId: 'us-story-020',
  },
  {
    id: 'box-02',
    question: 'How long did Joe Louis need to beat Max Schmeling in their 1938 rematch at Yankee Stadium?',
    options: ['Eight rounds', 'Three rounds', 'Less than one round', 'Fifteen rounds'],
    answer: 2,
    explanation:
      'Louis won in 2 minutes and 4 seconds of the first round. Schmeling had knocked him out in the 12th round at the same stadium in 1936.',
    imageId: '12',
  },
  {
    id: 'box-03',
    question: 'Joe Louis won the heavyweight title at Chicago\'s Comiskey Park in 1937 by knocking out whom?',
    options: ['Max Baer', 'Primo Carnera', 'Jack Sharkey', 'James J. Braddock'],
    answer: 3,
    explanation:
      'Louis stopped Braddock in the eighth round. He went on to defend the title 25 times, a heavyweight record.',
    imageId: 'us-story-201',
  },
  {
    id: 'box-04',
    question: 'Rocky Marciano retired as heavyweight champion in 1956 with what unbeaten professional record?',
    options: ['47-0', '49-0', '50-0', '51-0'],
    answer: 1,
    explanation:
      'One of his best-known wins came at Madison Square Garden in 1951, when he knocked out an aging Joe Louis. Louis never fought again.',
    imageId: 'us-venue-057',
  },
  {
    id: 'box-05',
    question: 'Sugar Ray Robinson won the world middleweight title a record how many times?',
    options: ['Three', 'Four', 'Six', 'Five'],
    answer: 3,
    explanation:
      'He first took it from Jake LaMotta in Chicago in 1951, in a fight nicknamed the St. Valentine\'s Day Massacre. Before that he had been welterweight champion.',
    imageId: 'us-venue-060',
  },
  {
    id: 'box-06',
    question: 'In 1923 at the Polo Grounds, which Argentine knocked Jack Dempsey out of the ring before losing in the second round?',
    options: ['Luis Firpo', 'Georges Carpentier', 'Jess Willard', 'Gene Tunney'],
    answer: 0,
    explanation:
      'Firpo, nicknamed the Wild Bull of the Pampas, sent Dempsey through the ropes in the first round. Ringside reporters helped push the champion back in.',
    imageId: 'us-venue-134',
  },
  {
    id: 'box-07',
    question: 'Which future heavyweight champion was controversially disqualified in the semi-finals of the 1984 Olympics in Los Angeles?',
    options: ['Mike Tyson', 'Lennox Lewis', 'Evander Holyfield', 'Riddick Bowe'],
    answer: 2,
    explanation:
      'Holyfield was ruled to have hit Kevin Barry of New Zealand after the referee\'s break, and settled for bronze. The boxing was held at the Los Angeles Memorial Sports Arena.',
    imageId: 'us-athlete-108',
  },
  {
    id: 'box-08',
    question: 'Who stopped the 1975 "Thrilla in Manila" by refusing to let Joe Frazier come out for the 15th round?',
    options: ['Eddie Futch', 'Angelo Dundee', 'Cus D\'Amato', 'Emanuel Steward'],
    answer: 0,
    explanation:
      'Frazier\'s trainer Futch ended it because Frazier could barely see. Ali later said it was the closest thing to dying he knew.',
    imageId: 'us-venue-058',
  },
  {
    id: 'box-09',
    question: 'Cassius Clay, later Muhammad Ali, won Olympic gold at the 1960 Rome Games in which weight class?',
    options: ['Heavyweight', 'Light heavyweight', 'Middleweight', 'Welterweight'],
    answer: 1,
    explanation:
      'The 18-year-old from Louisville beat Zbigniew Pietrzykowski of Poland in the final. He turned professional later that year.',
    imageId: 'e24',
  },
  {
    id: 'box-10',
    question: 'In 1986, Mike Tyson became the youngest heavyweight champion at 20 by beating which boxer in Las Vegas?',
    options: ['Pinklon Thomas', 'Michael Spinks', 'Tim Witherspoon', 'Trevor Berbick'],
    answer: 3,
    explanation:
      'Tyson stopped Berbick in the second round to take the WBC belt. Within a year he had unified the WBA and IBF titles too.',
    imageId: 'us-venue-087',
  },
];

export default questions;
