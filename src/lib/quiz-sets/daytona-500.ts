import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'daytona-01',
    question: 'Who won the first Daytona 500 in 1959, after a photo finish that took days to decide?',
    options: ['Johnny Beauchamp', 'Fireball Roberts', 'Lee Petty', 'Junior Johnson'],
    answer: 2,
    explanation:
      'Beauchamp was first declared the winner, but Bill France Sr. studied photos and newsreel footage for three days before awarding the race to Petty.',
    imageId: 'us-venue-110',
  },
  {
    id: 'daytona-02',
    question: 'Before Daytona International Speedway opened in 1959, where were stock car races at Daytona run?',
    options: ['On a dirt fairground oval', 'On the beach and a stretch of highway', 'On the streets of downtown Daytona', 'On a converted airport runway'],
    answer: 1,
    explanation:
      'The Daytona Beach road course used the hard-packed sand and the paved road behind the dunes. Bill France Sr. built the speedway to replace it.',
    imageId: 'us-venue-112',
  },
  {
    id: 'daytona-03',
    question: 'How steeply are the turns at Daytona International Speedway banked?',
    options: ['18 degrees', '24 degrees', '33 degrees', '31 degrees'],
    answer: 3,
    explanation:
      'The 31-degree turns sit on a 2.5-mile tri-oval. Talladega, Daytona\'s bigger sister track in Alabama, is banked even steeper at 33 degrees.',
    imageId: 'us-venue-118',
  },
  {
    id: 'daytona-04',
    question: 'What is the Daytona 500 famously nicknamed?',
    options: ['The Great American Race', 'The Lady in Black', 'The Brickyard', 'The Race of Champions'],
    answer: 0,
    explanation:
      'Unlike most sports, stock car racing opens its season with its biggest race each February. The Lady in Black is Darlington, and the Brickyard is Indianapolis.',
    imageId: 'us-venue-116',
  },
  {
    id: 'daytona-05',
    question: 'The Daytona 500 winner\'s trophy is named after which man?',
    options: ['Harley J. Earl', 'Bill France Sr.', 'Fireball Roberts', 'Curtis Turner'],
    answer: 0,
    explanation:
      'Earl was General Motors\' longtime head of design and the man behind the first Chevrolet Corvette. His trophy has gone to the winner since the first race in 1959.',
    imageId: 'us-venue-117',
  },
  {
    id: 'daytona-06',
    question: 'In 1976, Richard Petty and which rival crashed off the final turn on the last lap, with the rival limping across the line to win?',
    options: ['Cale Yarborough', 'Bobby Allison', 'David Pearson', 'Benny Parsons'],
    answer: 2,
    explanation:
      'Pearson kept his engine running and crawled to the finish, while Petty\'s stalled car sat in the grass just short of the line. It was Pearson\'s only Daytona 500 win.',
    imageId: 'us-story-215',
  },
  {
    id: 'daytona-07',
    question: 'Who won the 1979 Daytona 500 after the two leaders crashed on the final lap?',
    options: ['Darrell Waltrip', 'A.J. Foyt', 'Buddy Baker', 'Richard Petty'],
    answer: 3,
    explanation:
      'Cale Yarborough and Donnie Allison wrecked while fighting for the lead, and a fistfight with Bobby Allison followed. CBS was showing the race live from start to finish to a snowbound East Coast.',
    imageId: 'us-venue-254',
  },
  {
    id: 'daytona-08',
    question: 'Dale Earnhardt finally won the Daytona 500 in 1998. On which attempt did he do it?',
    options: ['His 15th', 'His 18th', 'His 20th', 'His 23rd'],
    answer: 2,
    explanation:
      'Crew members from nearly every team lined pit road to shake his hand on the way to Victory Lane. It was his only win in the race.',
    imageId: 'us-athlete-117',
  },
  {
    id: 'daytona-09',
    question: 'In 2011, who became the youngest Daytona 500 winner, one day after his 20th birthday?',
    options: ['Joey Logano', 'Kyle Busch', 'Ricky Stenhouse Jr.', 'Trevor Bayne'],
    answer: 3,
    explanation:
      'Driving the Wood Brothers\' No. 21 Ford, he won in only his second Cup start. Jeff Gordon had held the record since winning at 25 in 1997.',
    imageId: 'us-venue-114',
  },
  {
    id: 'daytona-10',
    question: 'In 2013, who became the first woman to win the pole position for the Daytona 500?',
    options: ['Janet Guthrie', 'Danica Patrick', 'Shawna Robinson', 'Sarah Fisher'],
    answer: 1,
    explanation:
      'She finished eighth in the race itself. Patrick had already finished third in the 2009 Indianapolis 500, the best result by a woman there at the time.',
    imageId: 'us-venue-109',
  },
];

export default questions;
