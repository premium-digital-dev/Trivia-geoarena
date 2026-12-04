import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'bat-01',
    question: 'Joe DiMaggio\'s 56-game hitting streak ended in July 1941. In which city was he finally stopped?',
    options: ['Detroit', 'Cleveland', 'Boston', 'Chicago'],
    answer: 1,
    explanation:
      'Indians third baseman Ken Keltner made two fine backhanded stops to rob him. DiMaggio then started a new streak of 16 games.',
    imageId: '12',
  },
  {
    id: 'bat-02',
    question: 'Ted Williams went into the last day of 1941 hitting .3996, which would have rounded up. After insisting on playing both games of a doubleheader, what did he finish at?',
    options: ['.401', '.404', '.411', '.406'],
    answer: 3,
    explanation:
      'He went 6-for-8 against the Athletics at Shibe Park in Philadelphia. No major leaguer has hit .400 over a full season since.',
    imageId: 'us-venue-403',
  },
  {
    id: 'bat-03',
    question: 'Tony Gwynn was chasing .400 when the 1994 players\' strike ended the season. What was he hitting?',
    options: ['.384', '.388', '.394', '.399'],
    answer: 2,
    explanation:
      'Gwynn won eight batting titles with San Diego, tying Honus Wagner\'s National League record.',
    imageId: 'us-story-205',
  },
  {
    id: 'bat-04',
    question: 'Detroit\'s Ty Cobb, one of the greatest hitters of all time, was known by what nickname?',
    options: ['The Georgia Peach', 'The Flying Dutchman', 'The Rajah', 'The Iron Horse'],
    answer: 0,
    explanation:
      'Raised in rural Georgia, Cobb spent 22 of his 24 seasons with the Tigers and retired in 1928 with 4,189 hits.',
    imageId: 'us-venue-037',
  },
  {
    id: 'bat-05',
    question: 'Who set the modern single-season batting average record of .424 in 1924?',
    options: ['George Sisler', 'Harry Heilmann', 'Rogers Hornsby', 'Ty Cobb'],
    answer: 2,
    explanation:
      'Playing for the Cardinals at Sportsman\'s Park, he hit over .400 three times in four seasons: .401 in 1922, .424 in 1924 and .403 in 1925.',
    imageId: 'us-story-224',
  },
  {
    id: 'bat-06',
    question: 'In 2004, Ichiro Suzuki broke George Sisler\'s 84-year-old record for hits in a season. How many did he finish with?',
    options: ['257', '259', '270', '262'],
    answer: 3,
    explanation:
      'Sisler had set the mark of 257 for the St. Louis Browns in 1920. Ichiro also won the batting title that year with a .372 average.',
    imageId: 'us-venue-040',
  },
  {
    id: 'bat-07',
    question: 'Minnesota\'s Rod Carew flirted with .400 in 1977 and won the MVP award. What did he finish at?',
    options: ['.379', '.388', '.384', '.393'],
    answer: 1,
    explanation:
      'It matched Ted Williams\'s .388 from 1957. Carew won seven batting titles, all of them with the Twins.',
    imageId: 'us-story-211',
  },
  {
    id: 'bat-08',
    question: 'Which Kansas City star is the only player to win batting titles in three different decades?',
    options: ['Willie Wilson', 'Hal McRae', 'George Brett', 'Frank White'],
    answer: 2,
    explanation:
      'He won in 1976, 1980 and 1990, and spent all 21 of his seasons with the Royals.',
    imageId: 'us-venue-033',
  },
  {
    id: 'bat-09',
    question: 'Pete Rose\'s 1978 hitting streak tied Willie Keeler\'s National League record. How many games did it last?',
    options: ['39', '41', '44', '48'],
    answer: 2,
    explanation:
      'The streak ended in Atlanta on August 1, 1978, when Braves reliever Gene Garber struck Rose out in the ninth inning.',
    imageId: 'us-story-222',
  },
  {
    id: 'bat-10',
    question: 'Who holds the all-time single-season batting average record, .440 in 1894?',
    options: ['Willie Keeler', 'Ed Delahanty', 'Jesse Burkett', 'Hugh Duffy'],
    answer: 3,
    explanation:
      'He did it for the Boston Beaneaters and also led the National League in home runs and RBIs that year.',
    imageId: 'us-story-202',
  },
];

export default questions;
