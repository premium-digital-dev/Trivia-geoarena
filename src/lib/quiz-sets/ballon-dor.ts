import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'ballon-01',
    question: 'Which magazine created the Ballon d\'Or in 1956?',
    options: ['L\'Equipe', 'France Football', 'Kicker', 'World Soccer'],
    answer: 1,
    explanation:
      'The idea came from its journalist Gabriel Hanot, and for decades the winner was chosen by a panel of European football writers.',
    imageId: '2',
  },
  {
    id: 'ballon-02',
    question: 'In 1995 the award was opened to non-Europeans playing for European clubs. Who won it that year?',
    options: ['Abedi Pele', 'Roger Milla', 'George Weah', 'Ronaldo'],
    answer: 2,
    explanation:
      'The Liberian striker had moved from Paris Saint-Germain to AC Milan that summer. He was later elected president of Liberia.',
    imageId: '29',
  },
  {
    id: 'ballon-03',
    question: 'Michel Platini won the Ballon d\'Or three years running, from 1983 to 1985. Which club was he playing for?',
    options: ['Saint-Etienne', 'Juventus', 'Inter Milan', 'Nancy'],
    answer: 1,
    explanation:
      'He was the top scorer in Serie A in each of those seasons and helped the Turin club win the European Cup in 1985.',
    imageId: 's42',
  },
  {
    id: 'ballon-04',
    question: 'Marco van Basten won the Ballon d\'Or in 1988, 1989 and 1992. Which club was he playing for each time?',
    options: ['Ajax', 'PSV Eindhoven', 'AC Milan', 'Inter Milan'],
    answer: 2,
    explanation:
      'An ankle injury stopped him playing in 1993, when he was only 28, and he formally retired two years later.',
    imageId: '8',
  },
  {
    id: 'ballon-05',
    question: 'Who became the first two-time winner of the Ballon d\'Or, in 1957 and 1959?',
    options: ['Alfredo Di Stefano', 'Raymond Kopa', 'Ferenc Puskas', 'Luis Suarez'],
    answer: 0,
    explanation:
      'His Real Madrid teammate Raymond Kopa won it in between, in 1958, the same year he led France to third place at the World Cup.',
    imageId: '1',
  },
  {
    id: 'ballon-06',
    question: 'Which Bayern Munich striker became the first German to win the Ballon d\'Or, in 1970?',
    options: ['Franz Beckenbauer', 'Uwe Seeler', 'Karl-Heinz Rummenigge', 'Gerd Muller'],
    answer: 3,
    explanation:
      'He had scored 10 goals at the 1970 World Cup in Mexico. Teammate Franz Beckenbauer won the award in 1972 and 1976.',
    imageId: '6',
  },
  {
    id: 'ballon-07',
    question: 'In 2001, which Liverpool striker became the first English winner since Kevin Keegan?',
    options: ['Michael Owen', 'Steven Gerrard', 'Alan Shearer', 'David Beckham'],
    answer: 0,
    explanation:
      'That year he scored twice in the FA Cup final and hit a hat-trick for England in a 5-1 win over Germany in Munich.',
    imageId: '14',
  },
  {
    id: 'ballon-08',
    question: 'In which year did Lionel Messi win his first Ballon d\'Or?',
    options: ['2007', '2008', '2010', '2009'],
    answer: 3,
    explanation:
      'He won the next three as well, a run of four in a row through 2012, all while playing for Barcelona.',
    imageId: '3',
  },
  {
    id: 'ballon-09',
    question: 'Who won the 2018 Ballon d\'Or, ending a ten-year run of wins by Lionel Messi and Cristiano Ronaldo?',
    options: ['Antoine Griezmann', 'Mohamed Salah', 'Luka Modric', 'Kylian Mbappe'],
    answer: 2,
    explanation:
      'The Real Madrid midfielder had captained Croatia to the World Cup final in Moscow that summer.',
    imageId: 'e17',
  },
  {
    id: 'ballon-10',
    question: 'Who won the first women\'s Ballon d\'Or, in 2018?',
    options: ['Megan Rapinoe', 'Ada Hegerberg', 'Pernille Harder', 'Marta'],
    answer: 1,
    explanation:
      'The Norwegian striker played for Lyon. Megan Rapinoe won the second women\'s award a year later.',
    imageId: 's11',
  },
];

export default questions;
