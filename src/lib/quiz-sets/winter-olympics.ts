import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'winter-01',
    question: 'The first Winter Olympics were held in 1924 in which French resort?',
    options: ['Grenoble', 'Chamonix', 'Albertville', 'Val d\'Isère'],
    answer: 1,
    explanation:
      'The event was billed as an "International Winter Sports Week" and only later recognised as the first Winter Games. American Charles Jewtraw won its first gold, in the 500 m speed skating.',
    imageId: 'us-out-014',
  },
  {
    id: 'winter-02',
    question: 'At Lake Placid in 1932, Eddie Eagan won bobsled gold to become the first athlete with golds at both the Summer and Winter Olympics. What was his Summer sport?',
    options: ['Rowing', 'Wrestling', 'Boxing', 'Fencing'],
    answer: 2,
    explanation:
      'Eagan had won the light heavyweight title at the 1920 Antwerp Games. In 1932 he pushed the four-man sled that won gold.',
    imageId: 'us-out-015',
  },
  {
    id: 'winter-03',
    question: 'Eric Heiden won all five men\'s speed skating events at Lake Placid in 1980. What was the longest of them?',
    options: ['5,000 m', '3,000 m', '15,000 m', '10,000 m'],
    answer: 3,
    explanation:
      'He finished his sweep with a world record in that race. Heiden later raced bicycles professionally and became an orthopedic surgeon.',
    imageId: '21',
  },
  {
    id: 'winter-04',
    question: 'Which sport made its Olympic debut at Squaw Valley in 1960?',
    options: ['Biathlon', 'Luge', 'Curling', 'Freestyle skiing'],
    answer: 0,
    explanation:
      'Squaw Valley is also the only Winter Games without bobsled, because the organisers chose not to build a track.',
    imageId: 'us-story-003',
  },
  {
    id: 'winter-05',
    question: 'At Salt Lake City in 2002, which 16-year-old American won the women\'s figure skating gold?',
    options: ['Michelle Kwan', 'Sarah Hughes', 'Sasha Cohen', 'Tara Lipinski'],
    answer: 1,
    explanation:
      'She was fourth after the short program and won with a free skate full of triple-triple combinations. Favourite Michelle Kwan took bronze.',
    imageId: 'us-venue-077',
  },
  {
    id: 'winter-06',
    question: 'Norway\'s Sonja Henie won how many Olympic figure skating titles in a row?',
    options: ['Four', 'Two', 'Five', 'Three'],
    answer: 3,
    explanation:
      'She won in 1928, 1932 and 1936 after finishing last at Chamonix in 1924 at the age of 11. She later became a Hollywood film star.',
    imageId: 'us-out-010',
  },
  {
    id: 'winter-07',
    question: 'The Jamaican bobsled team\'s debut at the 1988 Calgary Games inspired which 1993 film?',
    options: ['Miracle', 'Eddie the Eagle', 'Cool Runnings', 'Blades of Glory'],
    answer: 2,
    explanation:
      'Their four-man sled crashed on a run, and the team walked it to the finish line to cheers from the crowd.',
    imageId: 'us-out-011',
  },
  {
    id: 'winter-08',
    question: 'Which Swiss resort, the birthplace of bobsleigh, hosted the Winter Olympics in 1928 and 1948?',
    options: ['Davos', 'St. Moritz', 'Zermatt', 'Gstaad'],
    answer: 1,
    explanation:
      'Its Olympia Bobrun is rebuilt from natural ice every winter. The resort is also home to the Cresta Run, the famous skeleton toboggan track.',
    imageId: 'us-out-009',
  },
  {
    id: 'winter-09',
    question: 'At Salt Lake City in 2002, Vonetta Flowers became the first Black athlete to win Winter Olympic gold. In which sport?',
    options: ['Speed skating', 'Luge', 'Skeleton', 'Bobsled'],
    answer: 3,
    explanation:
      'A former sprinter, she pushed the sled for pilot Jill Bakken in the first Olympic women\'s event in the sport.',
    imageId: 'us-story-229',
  },
  {
    id: 'winter-10',
    question: 'Figure skating was held at the Olympics years before the first Winter Games. At which Summer Games did it debut?',
    options: ['London 1908', 'Paris 1900', 'Stockholm 1912', 'St. Louis 1904'],
    answer: 0,
    explanation:
      'The events were staged in October at an indoor rink. Sweden\'s Ulrich Salchow, whose name lives on in a jump, won the men\'s title.',
    imageId: 'us-story-019',
  },
];

export default questions;
