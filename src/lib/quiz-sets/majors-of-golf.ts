import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'golf-01',
    question: 'Who holds the record for most Masters titles, with six?',
    options: ['Arnold Palmer', 'Tiger Woods', 'Jack Nicklaus', 'Gary Player'],
    answer: 2,
    explanation:
      'His sixth green jacket came in 1986, when he shot 30 on the back nine at age 46 to become the oldest Masters champion.',
    imageId: 'us-venue-125',
  },
  {
    id: 'golf-02',
    question: 'What is the trophy for The Open Championship popularly called?',
    options: ['The Wanamaker Trophy', 'The Claret Jug', 'The Green Jacket', 'The Ryder Cup'],
    answer: 1,
    explanation:
      'The silver jug has been presented since 1873. The Open itself dates from 1860, when it was first played at Prestwick, which makes it the oldest of the majors.',
    imageId: '14',
  },
  {
    id: 'golf-03',
    question: 'Which hole on the Old Course at St Andrews is known as the Road Hole?',
    options: ['1st', '11th', '18th', '17th'],
    answer: 3,
    explanation:
      'Players drive blind over hotel sheds, and the green sits beside a road and a stone wall, with the deep Road Bunker guarding the front.',
    imageId: 's17',
  },
  {
    id: 'golf-04',
    question: 'In 2000, Tiger Woods won the U.S. Open at Pebble Beach by how many strokes?',
    options: ['8', '12', '15', '18'],
    answer: 2,
    explanation:
      'It remains the largest winning margin in major championship history. He was the only player to finish the week under par.',
    imageId: 'us-venue-126',
  },
  {
    id: 'golf-05',
    question: 'Which architect designed Pinehurst No. 2 in North Carolina?',
    options: ['Donald Ross', 'Alister MacKenzie', 'A.W. Tillinghast', 'Robert Trent Jones'],
    answer: 0,
    explanation:
      'The Scottish-born Ross reworked the course for decades and lived beside it. Payne Stewart won the 1999 U.S. Open there with a long putt on the last hole.',
    imageId: 'us-venue-128',
  },
  {
    id: 'golf-06',
    question: 'In 1930, Bobby Jones completed golf\'s original Grand Slam by winning which event at Merion?',
    options: ['U.S. Open', 'The Open', 'British Amateur', 'U.S. Amateur'],
    answer: 3,
    explanation:
      'Jones won the British Amateur, The Open, the U.S. Open and the U.S. Amateur in one year, then retired at 28 and went on to co-found Augusta National.',
    imageId: 'us-story-225',
  },
  {
    id: 'golf-07',
    question: 'Which 20-year-old amateur beat Harry Vardon and Ted Ray to win the 1913 U.S. Open at The Country Club?',
    options: ['Walter Hagen', 'Francis Ouimet', 'Bobby Jones', 'Gene Sarazen'],
    answer: 1,
    explanation:
      'Ouimet grew up across the street from the course in Brookline and won an 18-hole playoff. His win set off a golf boom in the United States.',
    imageId: 'us-story-232',
  },
  {
    id: 'golf-08',
    question: 'Who was the first golfer to win all four modern professional majors?',
    options: ['Ben Hogan', 'Gary Player', 'Jack Nicklaus', 'Gene Sarazen'],
    answer: 3,
    explanation:
      'Sarazen completed his set at the 1935 Masters, helped by a double eagle on the 15th hole that became known as the shot heard round the world.',
    imageId: 'us-story-234',
  },
  {
    id: 'golf-09',
    question: 'How many professional major championships did Jack Nicklaus win?',
    options: ['15', '18', '20', '14'],
    answer: 1,
    explanation:
      'Nicklaus won six Masters, five PGA Championships, four U.S. Opens and three Opens between 1962 and 1986. He grew up in Columbus, Ohio.',
    imageId: 'us-venue-085',
  },
  {
    id: 'golf-10',
    question: 'Which major championship was decided by match play until 1957?',
    options: ['PGA Championship', 'U.S. Open', 'The Open', 'The Masters'],
    answer: 0,
    explanation:
      'The PGA Championship switched to stroke play in 1958. Walter Hagen won it five times in the match play era, four of them in a row.',
    imageId: 'us-story-228',
  },
];

export default questions;
