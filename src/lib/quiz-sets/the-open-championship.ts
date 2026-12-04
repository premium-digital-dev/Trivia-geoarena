import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'opengolf-01',
    question: 'The first Open Championship was played in 1860 at which Scottish course?',
    options: ['St Andrews', 'Musselburgh', 'Prestwick', 'Carnoustie'],
    answer: 2,
    explanation:
      'Just eight professionals took part, and Willie Park Sr. won. The course hosted every Open until 1870.',
    imageId: 's17',
  },
  {
    id: 'opengolf-02',
    question: 'Before the Claret Jug existed, what was the original prize for winning the Open?',
    options: ['A silver salver', 'A red leather belt', 'A gold cup', 'A ceremonial sword'],
    answer: 1,
    explanation:
      'The Challenge Belt was made of red Morocco leather with a silver buckle. The Claret Jug was first presented in 1873.',
    imageId: 'us-story-234',
  },
  {
    id: 'opengolf-03',
    question: 'Why was no Open Championship held in 1871?',
    options: ['A cholera outbreak', 'A dispute over the course', 'Heavy snow in Scotland', 'There was no trophy to play for'],
    answer: 3,
    explanation:
      'Young Tom Morris had kept the Challenge Belt for good after his third win in a row in 1870. When the Open returned in 1872, he won it again.',
    imageId: 'us-venue-128',
  },
  {
    id: 'opengolf-04',
    question: 'Old Tom Morris won the 1867 Open at what age, still a record for the oldest champion?',
    options: ['46', '41', '44', '49'],
    answer: 0,
    explanation:
      'It was the fourth of his Open titles. His son, Young Tom Morris, is still the youngest champion, having won at 17 in 1868.',
    imageId: 'us-venue-125',
  },
  {
    id: 'opengolf-05',
    question: 'Harry Vardon, the record six-time Open champion, was born on which island?',
    options: ['Guernsey', 'Isle of Man', 'Jersey', 'Isle of Wight'],
    answer: 2,
    explanation:
      'He won his six Opens between 1896 and 1914. The overlapping grip that most golfers still use is named after him.',
    imageId: 'us-story-232',
  },
  {
    id: 'opengolf-06',
    question: 'In the 1977 "Duel in the Sun" at Turnberry, Tom Watson beat which rival by a single shot?',
    options: ['Tom Weiskopf', 'Lee Trevino', 'Johnny Miller', 'Jack Nicklaus'],
    answer: 3,
    explanation:
      'The pair played together over the last two rounds, and Watson shot 65 and 65. The third-placed finisher was ten shots behind the runner-up.',
    imageId: 'us-venue-126',
  },
  {
    id: 'opengolf-07',
    question: 'At Carnoustie in 1999, Jean van de Velde led by three shots on the final tee but lost a playoff. Who won?',
    options: ['Justin Leonard', 'Paul Lawrie', 'Colin Montgomerie', 'Sergio Garcia'],
    answer: 1,
    explanation:
      'Van de Velde took a triple-bogey seven after his ball ended up in the Barry Burn. The Scot then beat him and Justin Leonard in a four-hole playoff.',
    imageId: 's19',
  },
  {
    id: 'opengolf-08',
    question: 'Ben Hogan played the Open only once, in 1953, and won it. At which course?',
    options: ['Carnoustie', 'Muirfield', 'Royal Birkdale', 'Royal Lytham'],
    answer: 0,
    explanation:
      'That year he also won the Masters and the U.S. Open. A stretch of the sixth hole there is still known as Hogan\'s Alley.',
    imageId: 'us-story-225',
  },
  {
    id: 'opengolf-09',
    question: 'Which Australian won the Open five times, including three in a row from 1954 to 1956?',
    options: ['Kel Nagle', 'Greg Norman', 'Peter Thomson', 'Bobby Locke'],
    answer: 2,
    explanation:
      'He added further titles in 1958 and 1965. Only Harry Vardon, with six, has won the Open more often.',
    imageId: '10',
  },
  {
    id: 'opengolf-10',
    question: 'The little stone Swilcan Bridge, where champions often pose to say farewell, is on which Open course?',
    options: ['Muirfield', 'St Andrews', 'Royal Troon', 'Turnberry'],
    answer: 1,
    explanation:
      'It crosses the burn on the first and 18th holes of the Old Course. Arnold Palmer and Jack Nicklaus both waved goodbye to the Open from it.',
    imageId: '14',
  },
];

export default questions;
