import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'track-01',
    question: 'At the 1935 Big Ten meet in Ann Arbor, Jesse Owens set or tied how many world records in about 45 minutes?',
    options: ['Three', 'Four', 'Six', 'Eight'],
    answer: 2,
    explanation:
      'He was running for Ohio State. His long jump of 8.13 m that day stood as the world record for 25 years.',
    imageId: '27',
  },
  {
    id: 'track-02',
    question: 'How far did Bob Beamon jump to win the 1968 Olympic long jump in Mexico City?',
    options: ['8.55 m', '9.02 m', '8.75 m', '8.90 m'],
    answer: 3,
    explanation:
      'He broke the world record by 55 cm. It stood for almost 23 years, until Mike Powell jumped 8.95 m in Tokyo in 1991.',
    imageId: 's57',
  },
  {
    id: 'track-03',
    question: 'Dick Fosbury won the 1968 Olympic high jump with his back-first "Flop". Which university did he compete for?',
    options: ['UCLA', 'Oregon State', 'USC', 'Washington State'],
    answer: 1,
    explanation:
      'He developed the style as a teenager in Oregon. Within a few years it became the standard technique in the event.',
    imageId: 'us-story-233',
  },
  {
    id: 'track-04',
    question: 'At the 1984 Los Angeles Games, Carl Lewis won the 100 m, the 200 m, the 4x100 m relay and which other event?',
    options: ['Triple jump', '400 m', 'Long jump', '110 m hurdles'],
    answer: 2,
    explanation:
      'That matched Jesse Owens\'s four golds from 1936. Lewis went on to win the long jump at four straight Olympics.',
    imageId: 'us-athlete-108',
  },
  {
    id: 'track-05',
    question: 'At Seoul in 1988, Florence Griffith Joyner won gold in the 100 m, the 200 m and which other event?',
    options: ['4x400 m relay', '4x100 m relay', '400 m', '100 m hurdles'],
    answer: 1,
    explanation:
      'She also took silver in the 4x400 m relay. Her 200 m in Seoul, 21.34 seconds, was a world record.',
    imageId: 'e31',
  },
  {
    id: 'track-06',
    question: 'As a child in Tennessee, Wilma Rudolph wore a leg brace after suffering which illness?',
    options: ['Polio', 'Tuberculosis', 'Smallpox', 'Rickets'],
    answer: 0,
    explanation:
      'She went on to win the 100 m, the 200 m and the 4x100 m relay at the 1960 Rome Olympics, earning the nickname "the Tennessee Tornado".',
    imageId: 'e24',
  },
  {
    id: 'track-07',
    question: 'Which American won the Olympic discus at four straight Games, from 1956 to 1968?',
    options: ['Mac Wilkins', 'Parry O\'Brien', 'Al Oerter', 'John Powell'],
    answer: 2,
    explanation:
      'His first title came at the Melbourne Cricket Ground in 1956, when he was 20, and his last in Mexico City in 1968.',
    imageId: '10',
  },
  {
    id: 'track-08',
    question: 'Who won the decathlon at the 1948 London Olympics at the age of 17?',
    options: ['Bob Mathias', 'Rafer Johnson', 'Milt Campbell', 'Jim Thorpe'],
    answer: 0,
    explanation:
      'He had taken up the event only a few months earlier, and he defended his title in Helsinki in 1952.',
    imageId: 'e7',
  },
  {
    id: 'track-09',
    question: 'Edwin Moses won 122 straight races between 1977 and 1987 in which event?',
    options: ['110 m hurdles', '400 m', '800 m', '400 m hurdles'],
    answer: 3,
    explanation:
      'He won Olympic gold in 1976 and 1984 and the first world title in Helsinki in 1983. Danny Harris ended the streak in Madrid in 1987.',
    imageId: 'e28',
  },
  {
    id: 'track-10',
    question: 'Which Jewish American sprinter was dropped from the U.S. 4x100 m relay at Berlin in 1936, along with Sam Stoller?',
    options: ['Ralph Metcalfe', 'Marty Glickman', 'Frank Wykoff', 'Foy Draper'],
    answer: 1,
    explanation:
      'Jesse Owens and Ralph Metcalfe ran in their place, and the team won gold. Glickman later became a famous New York sports broadcaster.',
    imageId: 'a1',
  },
];

export default questions;
