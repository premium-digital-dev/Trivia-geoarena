import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'cup-01',
    question: 'Montevideo\'s Estadio Centenario, built for the first World Cup in 1930, was named to mark the 100th anniversary of what?',
    options: ['The founding of Montevideo', 'Uruguay\'s first constitution', 'The first football match in South America', 'The birth of Jose Artigas'],
    answer: 1,
    explanation:
      'Uruguay\'s first constitution dates from 1830. The stadium was not finished for the opening days of the tournament but hosted the final.',
    imageId: 'e10',
  },
  {
    id: 'cup-02',
    question: 'Which country won the deciding match of the 1950 World Cup at the Maracana, the game Brazilians call the "Maracanazo"?',
    options: ['Brazil', 'Sweden', 'Spain', 'Uruguay'],
    answer: 3,
    explanation:
      'Uruguay came from behind to win 2-1, with Alcides Ghiggia scoring the winner in front of about 200,000 stunned fans.',
    imageId: 'e6',
  },
  {
    id: 'cup-03',
    question: 'Who scored a hat-trick for England in the 1966 World Cup final at Wembley?',
    options: ['Bobby Charlton', 'Geoff Hurst', 'Martin Peters', 'Roger Hunt'],
    answer: 1,
    explanation:
      'Geoff Hurst scored three as England beat West Germany 4-2 after extra time. His second goal, off the crossbar, is still argued about.',
    imageId: 'e7',
  },
  {
    id: 'cup-04',
    question: 'Brazil won the 1970 World Cup final at the Estadio Azteca 4-1. Who did they beat?',
    options: ['Italy', 'West Germany', 'Uruguay', 'England'],
    answer: 0,
    explanation:
      'It was Brazil\'s third title, so they kept the Jules Rimet Trophy for good. Carlos Alberto finished the scoring with a famous team goal.',
    imageId: 'e21',
  },
  {
    id: 'cup-05',
    question: 'At the Azteca in 1986, Diego Maradona scored the "Hand of God" goal against which team?',
    options: ['Belgium', 'West Germany', 'England', 'Italy'],
    answer: 2,
    explanation:
      'It came in the quarter-final. Four minutes later Maradona dribbled past half the England team for what was voted the Goal of the Century.',
    imageId: 's57',
  },
  {
    id: 'cup-06',
    question: 'Whose missed penalty, the last kick of the shootout, handed Brazil the 1994 World Cup at the Rose Bowl?',
    options: ['Paolo Maldini', 'Gianfranco Zola', 'Alessandro Costacurta', 'Roberto Baggio'],
    answer: 3,
    explanation:
      'Roberto Baggio blazed his kick over the bar after a 0-0 draw. It was the first World Cup final decided on penalties.',
    imageId: '32',
  },
  {
    id: 'cup-07',
    question: 'Who scored the extra-time winner for Spain in the 2010 World Cup final in Johannesburg?',
    options: ['David Villa', 'Andres Iniesta', 'Xavi', 'Fernando Torres'],
    answer: 1,
    explanation:
      'Iniesta struck in the 116th minute against the Netherlands at Soccer City. It was Spain\'s first World Cup title.',
    imageId: 's54',
  },
  {
    id: 'cup-08',
    question: 'In the 2006 final in Berlin, Zinedine Zidane was sent off for head-butting which Italy player?',
    options: ['Marco Materazzi', 'Fabio Cannavaro', 'Gennaro Gattuso', 'Andrea Pirlo'],
    answer: 0,
    explanation:
      'It was the last match of Zidane\'s career. Italy went on to beat France on penalties at the Olympiastadion.',
    imageId: '16',
  },
  {
    id: 'cup-09',
    question: 'Who scored a hat-trick in the 2022 World Cup final at Lusail Stadium?',
    options: ['Lionel Messi', 'Angel Di Maria', 'Julian Alvarez', 'Kylian Mbappe'],
    answer: 3,
    explanation:
      'Mbappe scored three in a 3-3 draw, the first final hat-trick since Geoff Hurst in 1966, but Argentina won on penalties.',
    imageId: '34',
  },
  {
    id: 'cup-10',
    question: 'Italy won the 1934 World Cup final in Rome against which team?',
    options: ['Hungary', 'Austria', 'Czechoslovakia', 'Germany'],
    answer: 2,
    explanation:
      'Italy came from behind to win 2-1 after extra time. They beat Hungary in the next final, in Paris in 1938.',
    imageId: 'e3',
  },
];

export default questions;
