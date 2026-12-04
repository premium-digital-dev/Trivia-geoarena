import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'ryder-01',
    question: 'Samuel Ryder, the English businessman who donated the trophy, made his fortune selling what?',
    options: ['Golf balls', 'Whisky', 'Penny packets of seeds', 'Cotton cloth'],
    answer: 2,
    explanation:
      'The small golfer on top of the trophy is modeled on Abe Mitchell, the professional who gave Ryder lessons.',
    imageId: 'us-story-234',
  },
  {
    id: 'ryder-02',
    question: 'The first official Ryder Cup, in 1927, was played in which state?',
    options: ['Massachusetts', 'New York', 'Pennsylvania', 'Ohio'],
    answer: 0,
    explanation:
      'Walter Hagen\'s American team beat Great Britain 9.5-2.5 at Worcester Country Club.',
    imageId: 'us-story-225',
  },
  {
    id: 'ryder-03',
    question: 'At Royal Birkdale in 1969, Jack Nicklaus conceded a short putt on the final green to which British player?',
    options: ['Peter Oosterhuis', 'Tony Jacklin', 'Neil Coles', 'Brian Huggett'],
    answer: 1,
    explanation:
      'The putt was about two feet long, and the gesture left the match tied 16-16, so the Americans kept the Cup as holders. Birkdale lies on the coast north of Liverpool.',
    imageId: '14',
  },
  {
    id: 'ryder-04',
    question: 'In which year did the Great Britain and Ireland side expand to include players from continental Europe?',
    options: ['1973', '1977', '1979', '1983'],
    answer: 2,
    explanation:
      'Seve Ballesteros and Antonio Garrido were the first continental players, at The Greenbrier in West Virginia. Jack Nicklaus had urged the change to make the matches closer.',
    imageId: 'us-venue-128',
  },
  {
    id: 'ryder-05',
    question: 'When Europe won at The Belfry in 1985, it ended a drought dating back to which year\'s home win?',
    options: ['1957', '1965', '1969', '1973'],
    answer: 0,
    explanation:
      'Tony Jacklin captained Europe, and Sam Torrance holed the winning putt. The 1957 win had come for Great Britain at Lindrick.',
    imageId: 's18',
  },
  {
    id: 'ryder-06',
    question: 'In 1987, Europe won on American soil for the first time, at a course designed by which golf legend?',
    options: ['Arnold Palmer', 'Ben Hogan', 'Tom Watson', 'Jack Nicklaus'],
    answer: 3,
    explanation:
      'Nicklaus was also the U.S. captain that week at Muirfield Village, near his hometown of Columbus, Ohio.',
    imageId: 'us-venue-085',
  },
  {
    id: 'ryder-07',
    question: 'Who captained Europe at Brookline in 1999, when the Americans came back from 10-6 down?',
    options: ['Sam Torrance', 'Bernard Gallacher', 'Mark James', 'Seve Ballesteros'],
    answer: 2,
    explanation:
      'The U.S. took 8.5 of the 12 singles points on Sunday to win 14.5-13.5 at The Country Club.',
    imageId: 'us-story-232',
  },
  {
    id: 'ryder-08',
    question: 'Who captained the U.S. team that won at Valhalla in Louisville in 2008?',
    options: ['Paul Azinger', 'Tom Lehman', 'Hal Sutton', 'Davis Love III'],
    answer: 0,
    explanation:
      'He split his players into small "pods" to build team spirit, and the U.S. won 16.5-11.5 to end a run of three straight European wins.',
    imageId: 'us-story-228',
  },
  {
    id: 'ryder-09',
    question: 'On the final day at Medinah in 2012, which European star needed a police escort to reach his singles match on time?',
    options: ['Ian Poulter', 'Lee Westwood', 'Sergio Garcia', 'Rory McIlroy'],
    answer: 3,
    explanation:
      'He had mixed up his tee time because of the time zone, arrived with minutes to spare and still beat Keegan Bradley.',
    imageId: 'us-venue-019',
  },
  {
    id: 'ryder-10',
    question: 'At Celtic Manor in Wales in 2010, who beat Hunter Mahan to clinch the Ryder Cup for Europe?',
    options: ['Luke Donald', 'Graeme McDowell', 'Lee Westwood', 'Padraig Harrington'],
    answer: 1,
    explanation:
      'Rain pushed the matches into a fourth day, the first Monday finish in Ryder Cup history, and Europe won 14.5-13.5.',
    imageId: 'e16',
  },
];

export default questions;
