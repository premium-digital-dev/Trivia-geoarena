import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'endure-01',
    question: 'In what year was the first 24 Hours of Le Mans held?',
    options: ['1906', '1923', '1931', '1949'],
    answer: 1,
    explanation:
      'The Automobile Club de l\'Ouest ran it on public roads near Le Mans, the Circuit de la Sarthe. Belgium\'s Spa 24 Hours followed in 1924.',
    imageId: 'a13',
  },
  {
    id: 'endure-02',
    question: 'Ford finished 1-2-3 at Le Mans in 1966 with which car?',
    options: ['Mustang', 'Cobra Daytona', 'Thunderbird', 'GT40'],
    answer: 3,
    explanation:
      'It ended Ferrari\'s run of six straight Le Mans wins from 1960 to 1965. Ford won again in 1967, 1968 and 1969.',
    imageId: 'us-venue-111',
  },
  {
    id: 'endure-03',
    question: 'Which driver lost the 1966 Le Mans win after Ford staged a side-by-side finish for its top cars?',
    options: ['Dan Gurney', 'Ken Miles', 'A.J. Foyt', 'Phil Hill'],
    answer: 1,
    explanation:
      'He had already won Daytona and Sebring that year, but officials gave the win to Bruce McLaren and Chris Amon because their car had started further back and covered more distance.',
    imageId: 'us-story-218',
  },
  {
    id: 'endure-04',
    question: 'When is the Daytona 24-hour race traditionally held?',
    options: ['Memorial Day weekend', 'Mid-June', 'Late January', 'Fourth of July weekend'],
    answer: 2,
    explanation:
      'It began as a three-hour race in 1962 and became a 24-hour race in 1966. The road course uses part of the speedway\'s banking.',
    imageId: 'us-venue-110',
  },
  {
    id: 'endure-05',
    question: 'The 12 Hours of Sebring in Florida is run on a circuit built on what?',
    options: ['A former World War II airfield', 'An old horse racing track', 'Roads around a lake', 'A converted oval speedway'],
    answer: 0,
    explanation:
      'The track uses parts of Hendricks Field, a bomber training base, and its bumpy concrete runway sections are famous. The first 12-hour race was held in 1952.',
    imageId: 'us-venue-112',
  },
  {
    id: 'endure-06',
    question: 'In 1969, which driver protested the running "Le Mans start" by walking to his car, and then won the race anyway?',
    options: ['Jackie Stewart', 'Graham Hill', 'Pedro Rodríguez', 'Jacky Ickx'],
    answer: 3,
    explanation:
      'He and Jackie Oliver beat Hans Herrmann\'s Porsche by only a few seconds in a Ford, and the running start was dropped the following year.',
    imageId: 's84',
  },
  {
    id: 'endure-07',
    question: 'Porsche took its first overall Le Mans win in 1970 with which car?',
    options: ['911', '936', '917', '956'],
    answer: 2,
    explanation:
      'Hans Herrmann and Richard Attwood drove it to victory in a rain-soaked race.',
    imageId: 'us-venue-114',
  },
  {
    id: 'endure-08',
    question: 'Why were two chicanes added to the Mulsanne Straight at Le Mans in 1990?',
    options: ['The FIA stopped approving straights longer than 2 km', 'A crash had destroyed part of the road', 'Local residents complained about noise', 'Tire makers refused to supply the race'],
    answer: 0,
    explanation:
      'Before that, cars reached huge speeds on the roughly 6 km straight. In 1988 a WM-Peugeot was clocked at 405 km/h (252 mph).',
    imageId: 's90',
  },
  {
    id: 'endure-09',
    question: 'Which Danish driver won the 24 Hours of Le Mans nine times before retiring in 2014?',
    options: ['Jacky Ickx', 'Tom Kristensen', 'Derek Bell', 'Allan McNish'],
    answer: 1,
    explanation:
      'Six of those wins came in a row, from 2000 to 2005, mostly with Audi. Jacky Ickx had held the record with six.',
    imageId: 's83',
  },
  {
    id: 'endure-10',
    question: 'Which French manufacturer won the first 24 Hours of Le Mans?',
    options: ['Bentley', 'Bugatti', 'Lorraine-Dietrich', 'Chenard & Walcker'],
    answer: 3,
    explanation:
      'André Lagache and René Léonard drove the winning car. Bentley won the following year, the first of the British maker\'s victories in the 1920s.',
    imageId: 'us-venue-115',
  },
];

export default questions;
