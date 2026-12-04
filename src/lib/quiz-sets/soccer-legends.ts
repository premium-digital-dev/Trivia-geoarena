import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'socleg-01',
    question: 'Who won the first Ballon d\'Or in 1956?',
    options: ['Alfredo Di Stefano', 'Stanley Matthews', 'Raymond Kopa', 'Ferenc Puskas'],
    answer: 1,
    explanation:
      'He was 41 and playing for Blackpool at the time. He kept playing top-flight football until he was 50.',
    imageId: 'e7',
  },
  {
    id: 'socleg-02',
    question: 'Lev Yashin is the only goalkeeper to win the Ballon d\'Or. In which year did he win it?',
    options: ['1958', '1966', '1963', '1971'],
    answer: 2,
    explanation:
      'Nicknamed the "Black Spider" for his all-black kit, he spent his whole club career at Dynamo Moscow.',
    imageId: 'a12',
  },
  {
    id: 'socleg-03',
    question: 'FIFA\'s award for the year\'s most beautiful goal, first given in 2009, is named after which player?',
    options: ['Pele', 'Eusebio', 'Alfredo Di Stefano', 'Ferenc Puskas'],
    answer: 3,
    explanation:
      'Puskas scored 84 goals in 85 games for Hungary and later won three European Cups with Real Madrid.',
    imageId: '1',
  },
  {
    id: 'socleg-04',
    question: 'Alfredo Di Stefano began his career at which Buenos Aires club?',
    options: ['River Plate', 'Boca Juniors', 'Independiente', 'San Lorenzo'],
    answer: 0,
    explanation:
      'He was capped by both Argentina and Spain but never played at a World Cup.',
    imageId: 'e11',
  },
  {
    id: 'socleg-05',
    question: 'The "Cruyff Turn" was first shown to the world at the 1974 World Cup against which country?',
    options: ['Uruguay', 'Sweden', 'Bulgaria', 'Argentina'],
    answer: 1,
    explanation:
      'Cruyff left defender Jan Olsson stranded in Dortmund, though the game itself ended 0-0.',
    imageId: '33',
  },
  {
    id: 'socleg-06',
    question: 'In the 1970 World Cup semi-final against Italy, Franz Beckenbauer played on with which injury?',
    options: ['A broken nose', 'A torn hamstring', 'A broken wrist', 'A dislocated shoulder'],
    answer: 3,
    explanation:
      'With West Germany out of substitutes, he played with his arm strapped to his body. Italy won the "Game of the Century" 4-3 after extra time.',
    imageId: '19',
  },
  {
    id: 'socleg-07',
    question: 'Eusebio, Portugal\'s star at the 1966 World Cup, was born in which country?',
    options: ['Angola', 'Cape Verde', 'Mozambique', 'Guinea-Bissau'],
    answer: 2,
    explanation:
      'He was top scorer at the 1966 World Cup with nine goals, four of them in a 5-3 comeback win over North Korea.',
    imageId: '25',
  },
  {
    id: 'socleg-08',
    question: 'Pele\'s given name, Edson, was chosen in honour of which inventor?',
    options: ['Thomas Edison', 'Alexander Graham Bell', 'Nikola Tesla', 'Henry Ford'],
    answer: 0,
    explanation:
      'His full name is Edson Arantes do Nascimento. He won three World Cups with Brazil, in 1958, 1962 and 1970.',
    imageId: '7',
  },
  {
    id: 'socleg-09',
    question: 'Diego Maradona led which Italian club to its first Serie A title in 1987?',
    options: ['Roma', 'Fiorentina', 'Napoli', 'Sampdoria'],
    answer: 2,
    explanation:
      'The club won a second title in 1990. After his death in 2020, its stadium was renamed in his honour.',
    imageId: '20',
  },
  {
    id: 'socleg-10',
    question: 'Who was the first player to win the Ballon d\'Or three times?',
    options: ['Michel Platini', 'Franz Beckenbauer', 'Alfredo Di Stefano', 'Johan Cruyff'],
    answer: 3,
    explanation:
      'He won it in 1971, 1973 and 1974. Michel Platini later became the first to win it three years in a row, from 1983 to 1985.',
    imageId: '3',
  },
];

export default questions;
