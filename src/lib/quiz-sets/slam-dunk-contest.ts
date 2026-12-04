import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'dunk-01',
    question: 'Who won the first pro slam dunk contest, at the 1976 ABA All-Star Game in Denver, by taking off from the free-throw line?',
    options: ['David Thompson', 'Julius Erving', 'Artis Gilmore', 'George Gervin'],
    answer: 1,
    explanation:
      'Denver\'s own David Thompson finished second. It was the last ABA All-Star Game, because the league merged with the NBA that summer.',
    imageId: 'us-venue-065',
  },
  {
    id: 'dunk-02',
    question: 'College basketball banned the dunk in 1967. In which season was it allowed again?',
    options: ['1972-73', '1980-81', '1976-77', '1985-86'],
    answer: 2,
    explanation:
      'The ban was widely seen as aimed at UCLA\'s Lew Alcindor. He worked on his hook shot instead, and it became the famous skyhook.',
    imageId: 'us-story-221',
  },
  {
    id: 'dunk-03',
    question: 'Atlanta\'s Spud Webb won the 1986 dunk contest in his hometown of Dallas. How tall was he?',
    options: ['5 feet 3 inches', '5 feet 10 inches', '6 feet 0 inches', '5 feet 7 inches'],
    answer: 3,
    explanation:
      'He beat his own Hawks teammate, defending champion Dominique Wilkins, in the final round.',
    imageId: 'us-venue-063',
  },
  {
    id: 'dunk-04',
    question: 'Michael Jordan won his first dunk contest at the 1987 All-Star weekend. In which city was it held?',
    options: ['Seattle', 'Houston', 'Indianapolis', 'Denver'],
    answer: 0,
    explanation:
      'The game was played in the Kingdome. Jordan won again the next year at home in Chicago, taking off from the free-throw line for his final dunk.',
    imageId: 'us-venue-060',
  },
  {
    id: 'dunk-05',
    question: 'During his winning run at the 2000 contest in Oakland, Vince Carter hung from the rim by what?',
    options: ['His chin', 'His elbow', 'His wrist', 'One finger'],
    answer: 1,
    explanation:
      'He opened with a reverse 360 windmill and later told the cameras "It\'s over". The contest had been skipped in 1998 and 1999.',
    imageId: 'us-venue-056',
  },
  {
    id: 'dunk-06',
    question: 'After Darryl Dawkins shattered two backboards in 1979, what did the league bring in?',
    options: ['Breakaway rims', 'Padded stanchions', 'Steel backboards', 'A ban on hanging from the rim'],
    answer: 0,
    explanation:
      'The first came in Kansas City over Bill Robinzine, the second three weeks later at home in Philadelphia. Dawkins called himself "Chocolate Thunder".',
    imageId: 'us-venue-082',
  },
  {
    id: 'dunk-07',
    question: 'Before his no-look dunk at the 1991 contest in Charlotte, Celtics rookie Dee Brown bent down to pump up what?',
    options: ['The ball', 'His knee brace', 'His sneakers', 'His wristband'],
    answer: 2,
    explanation:
      'He wore Reebok Pumps and covered his eyes with his arm for the winning dunk. The moment gave the shoe a huge sales boost.',
    imageId: 'us-venue-081',
  },
  {
    id: 'dunk-08',
    question: 'Who won the league\'s first official dunk contest, held in Denver in 1984?',
    options: ['Julius Erving', 'Dominique Wilkins', 'Clyde Drexler', 'Larry Nance'],
    answer: 3,
    explanation:
      'The Phoenix forward beat Julius Erving in the final round. The contest has been part of All-Star weekend ever since, apart from 1998 and 1999.',
    imageId: 'us-venue-066',
  },
  {
    id: 'dunk-09',
    question: 'Two-time dunk champion Dominique Wilkins was known by which nickname?',
    options: ['The Human Highlight Film', 'Air Canada', 'The Glide', 'Dr. J'],
    answer: 0,
    explanation:
      'He won the contest in 1985 in Indianapolis and again in 1990 in Miami, and spent most of his career with the Atlanta Hawks.',
    imageId: 'us-venue-073',
  },
  {
    id: 'dunk-10',
    question: 'Who became the first player to win the dunk contest three times, in 2010?',
    options: ['Jason Richardson', 'Dwight Howard', 'Nate Robinson', 'Zach LaVine'],
    answer: 2,
    explanation:
      'The 5-foot-9 guard had also won in 2006 and 2009. In 2006 he jumped over Spud Webb, the 1986 champion.',
    imageId: 'us-venue-057',
  },
];

export default questions;
