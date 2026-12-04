import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'ucl-01',
    question: 'Real Madrid won the first five European Cups from 1956 to 1960. Which forward scored in all five of those finals?',
    options: ['Ferenc Puskas', 'Francisco Gento', 'Alfredo Di Stefano', 'Raymond Kopa'],
    answer: 2,
    explanation:
      'Di Stefano finished the run with a hat-trick in the 1960 final at Hampden Park, where Real beat Eintracht Frankfurt 7-3 and Puskas scored four.',
    imageId: '1',
  },
  {
    id: 'ucl-02',
    question: 'In 1967 Celtic\'s "Lisbon Lions" became the first British club to win the European Cup. Which team did they beat in the final?',
    options: ['Benfica', 'Inter Milan', 'Real Madrid', 'AC Milan'],
    answer: 1,
    explanation:
      'Celtic came from a goal down to win 2-1 at the Estadio Nacional. Famously, the whole team was born within about 30 miles of Glasgow.',
    imageId: 's17',
  },
  {
    id: 'ucl-03',
    question: 'Nottingham Forest won the European Cup in 1979 and again in 1980. Who was their manager?',
    options: ['Bob Paisley', 'Don Revie', 'Bill Shankly', 'Brian Clough'],
    answer: 3,
    explanation:
      'Forest beat Malmo in Munich in 1979 and Hamburg at the Santiago Bernabeu in 1980, both by 1-0. John Robertson scored the winner in Madrid.',
    imageId: 'a9',
  },
  {
    id: 'ucl-04',
    question: 'Who scored Manchester United\'s stoppage-time winner in the 1999 Champions League final in Barcelona?',
    options: ['Ole Gunnar Solskjaer', 'Teddy Sheringham', 'Dwight Yorke', 'Andy Cole'],
    answer: 0,
    explanation:
      'Sheringham equalised and Solskjaer poked in the winner from a corner moments later. The 2-1 win completed United\'s treble of league, FA Cup and European Cup.',
    imageId: '5',
  },
  {
    id: 'ucl-05',
    question: 'Which Liverpool goalkeeper saved Andriy Shevchenko\'s penalty to win the 2005 final shootout in Istanbul?',
    options: ['Pepe Reina', 'Sander Westerveld', 'Jerzy Dudek', 'Chris Kirkland'],
    answer: 2,
    explanation:
      'Dudek wobbled on his line in the style of Bruce Grobbelaar in the 1984 shootout. He also saved from Andrea Pirlo after a 3-3 draw.',
    imageId: 'e4',
  },
  {
    id: 'ucl-06',
    question: 'Which club, led by Johan Cruyff, won three European Cups in a row from 1971 to 1973?',
    options: ['Feyenoord', 'Bayern Munich', 'PSV Eindhoven', 'Ajax'],
    answer: 3,
    explanation:
      'Ajax beat Panathinaikos at Wembley in 1971, Inter in Rotterdam in 1972 and Juventus in Belgrade in 1973.',
    imageId: 'e7',
  },
  {
    id: 'ucl-07',
    question: 'Barcelona won their first European Cup at Wembley in 1992 with an extra-time free kick. Who scored it?',
    options: ['Ronald Koeman', 'Hristo Stoichkov', 'Michael Laudrup', 'Pep Guardiola'],
    answer: 0,
    explanation:
      'Koeman\'s strike beat Sampdoria 1-0. It was the last final played under the old European Cup name before the Champions League began.',
    imageId: '3',
  },
  {
    id: 'ucl-08',
    question: 'Fabio Capello\'s AC Milan won the 1994 final in Athens 4-0. Who did they beat?',
    options: ['Ajax', 'Barcelona', 'Benfica', 'Juventus'],
    answer: 1,
    explanation:
      'Milan were missing Franco Baresi and Alessandro Costacurta through suspension, yet Dejan Savicevic scored a famous lob in the rout.',
    imageId: 's34',
  },
  {
    id: 'ucl-09',
    question: 'Benfica beat Real Madrid 5-3 in the 1962 final in Amsterdam. Which young striker scored twice for them?',
    options: ['Jose Aguas', 'Mario Coluna', 'Jose Torres', 'Eusebio'],
    answer: 3,
    explanation:
      'Ferenc Puskas scored a hat-trick for Real but still lost. Benfica had also won the year before, beating Barcelona 3-2 in Bern.',
    imageId: '25',
  },
  {
    id: 'ucl-10',
    question: 'In the 1986 final in Seville, Steaua Bucharest goalkeeper Helmuth Duckadam saved how many penalties in the shootout?',
    options: ['2', '3', '4', '5'],
    answer: 2,
    explanation:
      'Barcelona missed every kick they took, and Steaua won the shootout 2-0. They were the first Eastern European club to win the European Cup.',
    imageId: 's24',
  },
];

export default questions;
