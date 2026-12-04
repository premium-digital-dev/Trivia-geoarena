import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'euros-01',
    question: 'The Soviet Union won the first European Championship in 1960. Which team did they beat in the final in Paris?',
    options: ['Czechoslovakia', 'Yugoslavia', 'France', 'Spain'],
    answer: 1,
    explanation:
      'Viktor Ponedelnik headed the winner in extra time for a 2-1 win. Lev Yashin was in goal for the Soviets.',
    imageId: '29',
  },
  {
    id: 'euros-02',
    question: 'Hosts Spain won the 1964 tournament by beating the holders in the final in Madrid. Who were the holders?',
    options: ['Hungary', 'Denmark', 'Soviet Union', 'Yugoslavia'],
    answer: 2,
    explanation:
      'Marcelino headed the winner in a 2-1 victory. Four years earlier Spain had withdrawn rather than play the Soviets in the quarter-finals.',
    imageId: 'e5',
  },
  {
    id: 'euros-03',
    question: 'Italy reached the 1968 final after their semi-final against the Soviet Union ended 0-0. How was the tie decided?',
    options: ['A coin toss', 'A penalty shootout', 'A replay', 'Corners won'],
    answer: 0,
    explanation:
      'Italy then drew the final 1-1 with Yugoslavia in Rome and won the replay 2-0 two days later.',
    imageId: 'e24',
  },
  {
    id: 'euros-04',
    question: 'Antonin Panenka\'s chipped penalty won the 1976 final for Czechoslovakia. Which team did they beat?',
    options: ['Netherlands', 'Yugoslavia', 'Italy', 'West Germany'],
    answer: 3,
    explanation:
      'It was the first major international final decided by a shootout. Uli Hoeness had blazed his kick over the bar before Panenka beat Sepp Maier.',
    imageId: 's32',
  },
  {
    id: 'euros-05',
    question: 'How many goals did Michel Platini score at Euro 1984, a tournament record?',
    options: ['Six', 'Seven', 'Nine', 'Eleven'],
    answer: 2,
    explanation:
      'He scored in all five of France\'s games, including two hat-tricks, and opened the scoring in the 2-0 final win over Spain at the Parc des Princes.',
    imageId: 'e14',
  },
  {
    id: 'euros-06',
    question: 'Denmark won Euro 1992 after being called in late to replace which banned team?',
    options: ['Yugoslavia', 'Romania', 'Soviet Union', 'Czechoslovakia'],
    answer: 0,
    explanation:
      'The Danes beat Germany 2-0 in the final at Gothenburg, with goals from John Jensen and Kim Vilfort.',
    imageId: 'a15',
  },
  {
    id: 'euros-07',
    question: 'Oliver Bierhoff\'s golden goal won the Euro 96 final at Wembley for Germany. Which team did they beat?',
    options: ['England', 'France', 'Czech Republic', 'Italy'],
    answer: 2,
    explanation:
      'Bierhoff came off the bench to score both German goals in the 2-1 win. It was the first major final settled by a golden goal.',
    imageId: 'e7',
  },
  {
    id: 'euros-08',
    question: 'Which German coach led Greece to the Euro 2004 title?',
    options: ['Berti Vogts', 'Jupp Heynckes', 'Ottmar Hitzfeld', 'Otto Rehhagel'],
    answer: 3,
    explanation:
      'Angelos Charisteas headed the only goal of the final against hosts Portugal in Lisbon. Greece had also beaten Portugal in the opening game.',
    imageId: '25',
  },
  {
    id: 'euros-09',
    question: 'In the Euro 2012 final in Kyiv, Spain beat Italy by what score?',
    options: ['2-0', '4-0', '3-1', '1-0'],
    answer: 1,
    explanation:
      'It is the biggest winning margin in a European Championship final. Spain became the first team to retain the title, with a World Cup win in between.',
    imageId: 's23',
  },
  {
    id: 'euros-10',
    question: 'Who scored the extra-time winner for Portugal in the Euro 2016 final against France?',
    options: ['Nani', 'Ricardo Quaresma', 'Renato Sanches', 'Eder'],
    answer: 3,
    explanation:
      'Portugal won 1-0 at the Stade de France even though Cristiano Ronaldo had gone off injured in the first half.',
    imageId: '2',
  },
];

export default questions;
