import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'legend-01',
    question: 'Tiger Woods set the Masters scoring record when he won at Augusta in 1997. How far under par did he finish?',
    options: ['15 under', '18 under', '20 under', '12 under'],
    answer: 1,
    explanation:
      'His total of 270 broke the tournament record. At 21 he was also the youngest Masters champion.',
    imageId: 'us-venue-125',
  },
  {
    id: 'legend-02',
    question: 'Bobby Jones hired which architect to design Augusta National after admiring his work at Cypress Point?',
    options: ['Donald Ross', 'A.W. Tillinghast', 'Seth Raynor', 'Alister MacKenzie'],
    answer: 3,
    explanation:
      'The British doctor turned course designer died in January 1934, about two months before the first Masters was played on his course.',
    imageId: 'us-venue-126',
  },
  {
    id: 'legend-03',
    question: 'What nearly killed Ben Hogan in February 1949, the year before his U.S. Open win at Merion?',
    options: ['A plane crash', 'A Greyhound bus hitting his car', 'A lightning strike', 'A heart attack'],
    answer: 1,
    explanation:
      'Hogan threw himself across his wife Valerie to protect her, and the steering column was driven into the driver\'s seat. Doctors feared he might never walk again.',
    imageId: 'us-story-225',
  },
  {
    id: 'legend-04',
    question: 'How old was Eddie Lowery, Francis Ouimet\'s caddie at the 1913 U.S. Open?',
    options: ['14', '17', '10', '8'],
    answer: 2,
    explanation:
      'Lowery skipped school to carry the bag for Ouimet, a former caddie himself. The photo of the pair striding down the fairway became one of golf\'s most famous images.',
    imageId: 'us-story-232',
  },
  {
    id: 'legend-05',
    question: 'Ben Hogan\'s first individual professional win came in 1940 at which Pinehurst event?',
    options: ['Western Open', 'Los Angeles Open', 'North and South Open', 'Bing Crosby Pro-Am'],
    answer: 2,
    explanation:
      'Hogan had turned pro in 1930 and struggled for a decade before the breakthrough. He went on to win 64 PGA Tour events.',
    imageId: 'us-venue-128',
  },
  {
    id: 'legend-06',
    question: 'At the 1896 U.S. Open at Shinnecock Hills, teenager John Shippen became what?',
    options: [
      'The first African-American to play in the U.S. Open',
      'The first amateur to win the U.S. Open',
      'The first player to break 70 at the U.S. Open',
      'The first left-handed U.S. Open champion',
    ],
    answer: 0,
    explanation:
      'When some players threatened to withdraw, USGA president Theodore Havemeyer said the championship would go on with Shippen in the field.',
    imageId: 'us-story-234',
  },
  {
    id: 'legend-07',
    question: 'After completing golf\'s Grand Slam in 1930, Bobby Jones retired from competition at what age?',
    options: ['24', '28', '35', '40'],
    answer: 1,
    explanation:
      'The Atlanta lawyer never turned professional. He went on to found Augusta National with Clifford Roberts.',
    imageId: 'us-story-222',
  },
  {
    id: 'legend-08',
    question: 'Arnold Palmer won the 1960 U.S. Open at Cherry Hills in Denver after starting the final round how many shots behind?',
    options: ['Seven', 'Three', 'Five', 'Ten'],
    answer: 0,
    explanation:
      'Palmer drove the green on the par-4 first hole and shot 65. The runner-up, two shots back, was a 20-year-old amateur named Jack Nicklaus.',
    imageId: 'us-venue-023',
  },
  {
    id: 'legend-09',
    question: 'At the 1932 Los Angeles Olympics, Babe Didrikson won gold in the 80 m hurdles and which other event?',
    options: ['Discus', 'High jump', 'Long jump', 'Javelin'],
    answer: 3,
    explanation:
      'She also took silver in the high jump. Later, as Babe Zaharias, she became the best woman golfer of her time.',
    imageId: 'us-athlete-108',
  },
  {
    id: 'legend-10',
    question: 'A year after cancer surgery, Babe Zaharias won the 1954 U.S. Women\'s Open by how many strokes?',
    options: ['4', '7', '12', '15'],
    answer: 2,
    explanation:
      'It was her third U.S. Women\'s Open title. She had helped found the LPGA in 1950 and died of cancer in 1956.',
    imageId: 'us-venue-059',
  },
];

export default questions;
