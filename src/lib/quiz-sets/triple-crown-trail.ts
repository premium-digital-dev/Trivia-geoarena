import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'crown-01',
    question: 'By how many lengths did Secretariat win the 1973 Belmont Stakes?',
    options: ['11', '21', '31', '41'],
    answer: 2,
    explanation:
      'His time of 2:24 for a mile and a half sealed the first Triple Crown in 25 years and set a world record on dirt.',
    imageId: 'us-venue-121',
  },
  {
    id: 'crown-02',
    question: 'What is the distance of the Kentucky Derby?',
    options: ['1 mile', '1 1/8 miles', '1 1/2 miles', '1 1/4 miles'],
    answer: 3,
    explanation:
      'The Derby was run over a mile and a half from 1875 until 1896, when Churchill Downs shortened it to the mile and a quarter it uses today.',
    imageId: 'us-story-228',
  },
  {
    id: 'crown-03',
    question: 'The winner of the Preakness Stakes is draped in a blanket of which flowers?',
    options: ['Roses', 'Black-eyed Susans', 'Carnations', 'Lilies'],
    answer: 1,
    explanation:
      'The black-eyed Susan is Maryland\'s state flower. The Kentucky Derby winner gets roses and the Belmont winner gets white carnations.',
    imageId: 'us-venue-048',
  },
  {
    id: 'crown-04',
    question: 'Which horse became the first winner of the Triple Crown, in 1919?',
    options: ['Sir Barton', 'Gallant Fox', 'War Admiral', 'Citation'],
    answer: 0,
    explanation:
      'Sir Barton had never won a race before he took the 1919 Kentucky Derby. The phrase "Triple Crown" only caught on after Gallant Fox swept the races in 1930.',
    imageId: 'us-venue-119',
  },
  {
    id: 'crown-05',
    question: 'In 2015, American Pharoah became the first Triple Crown winner since which horse swept the races in 1978?',
    options: ['Seattle Slew', 'Secretariat', 'Affirmed', 'Alydar'],
    answer: 2,
    explanation:
      'The 37-year gap was the longest in the history of the series. Affirmed beat his rival Alydar by narrow margins in all three races.',
    imageId: 'us-venue-124',
  },
  {
    id: 'crown-06',
    question: 'Which horse won the 2018 Triple Crown without ever having raced as a two-year-old?',
    options: ['Nyquist', 'California Chrome', 'Always Dreaming', 'Justify'],
    answer: 3,
    explanation:
      'Justify was the first Derby winner since Apollo in 1882 not to race at two. He retired unbeaten after just six starts.',
    imageId: 'us-venue-122',
  },
  {
    id: 'crown-07',
    question: 'Which of the three Triple Crown races was first run the earliest?',
    options: ['Kentucky Derby', 'Belmont Stakes', 'Preakness Stakes', 'They all began in 1875'],
    answer: 1,
    explanation:
      'The Belmont was first run in 1867 at Jerome Park in the Bronx, ahead of the Preakness in 1873 and the Derby in 1875.',
    imageId: 'us-venue-123',
  },
  {
    id: 'crown-08',
    question: 'Which Triple Crown winner is the only one to have sired another Triple Crown winner?',
    options: ['Count Fleet', 'Citation', 'Gallant Fox', 'Whirlaway'],
    answer: 2,
    explanation:
      'Gallant Fox won the Triple Crown in 1930, and his son Omaha repeated the feat in 1935.',
    imageId: 'us-venue-016',
  },
  {
    id: 'crown-09',
    question: 'Which jockey rode Secretariat to the 1973 Triple Crown?',
    options: ['Ron Turcotte', 'Steve Cauthen', 'Jean Cruguet', 'Victor Espinoza'],
    answer: 0,
    explanation:
      'The Canadian also rode Riva Ridge to wins in the 1972 Kentucky Derby and Belmont for the same stable, Meadow Stable.',
    imageId: 'us-story-212',
  },
  {
    id: 'crown-10',
    question: 'In a famous 1938 match race at Pimlico, Seabiscuit beat which Triple Crown winner?',
    options: ['Omaha', 'War Admiral', 'Whirlaway', 'Count Fleet'],
    answer: 1,
    explanation:
      'War Admiral had won the Triple Crown in 1937. Seabiscuit won the two-horse race by four lengths in front of a huge radio audience.',
    imageId: 'us-venue-270',
  },
];

export default questions;
