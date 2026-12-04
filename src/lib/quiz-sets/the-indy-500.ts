import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'indy-01',
    question: 'Which car won the first Indianapolis 500 in 1911?',
    options: ['Blitzen Benz', 'Marmon Wasp', 'Stutz Bearcat', 'Mercer Raceabout'],
    answer: 1,
    explanation:
      'Ray Harroun drove the yellow, single-seat Marmon to victory and retired from racing straight afterwards. The car is still on display in the Speedway museum.',
    imageId: 'us-venue-116',
  },
  {
    id: 'indy-02',
    question: 'Ray Harroun drove the 1911 race alone instead of with a riding mechanic. What did he fit to his car to see the traffic behind him?',
    options: ['A rear-view mirror', 'A periscope', 'A radio', 'A spotter\'s flag'],
    answer: 0,
    explanation:
      'Riding mechanics normally watched the cars behind, so rivals protested his single-seater. His mirror is often credited as one of the first fitted to a car.',
    imageId: 'us-venue-117',
  },
  {
    id: 'indy-03',
    question: 'The Speedway\'s original paving bricks were covered with asphalt, except for a strip of what width at the start-finish line?',
    options: ['One foot', 'One yard', 'Ten feet', 'Fifty feet'],
    answer: 1,
    explanation:
      'The last bricks on the racing surface were paved over by 1961, but the "yard of bricks" was left exposed as a tribute to the track\'s history.',
    imageId: 'us-venue-109',
  },
  {
    id: 'indy-04',
    question: 'The tradition of "kissing the bricks" at Indianapolis began in 1996 with which driver, after he won the Brickyard 400?',
    options: ['Jeff Gordon', 'Dale Earnhardt', 'Dale Jarrett', 'Rusty Wallace'],
    answer: 2,
    explanation:
      'Jarrett and crew chief Todd Parrott knelt and kissed the yard of bricks at the finish line. Indianapolis 500 winners soon adopted the ritual too.',
    imageId: 'us-venue-110',
  },
  {
    id: 'indy-05',
    question: 'Which of these drivers is NOT a four-time winner of the Indianapolis 500?',
    options: ['A.J. Foyt', 'Bobby Unser', 'Al Unser', 'Rick Mears'],
    answer: 1,
    explanation:
      'Bobby Unser won three times, in 1968, 1975 and 1981. His younger brother Al won four, in 1970, 1971, 1978 and 1987.',
    imageId: 'us-venue-118',
  },
  {
    id: 'indy-06',
    question: 'What is added to the Borg-Warner Trophy for each Indianapolis 500 winner?',
    options: ['A gold brick', 'An engraved signature', 'A sculpted likeness of his face', 'A replica of his car'],
    answer: 2,
    explanation:
      'The sterling silver trophy was first presented in 1936, and every winner\'s face is added in relief. Winners take home a smaller replica nicknamed the "Baby Borg".',
    imageId: 'us-story-220',
  },
  {
    id: 'indy-07',
    question: 'The Indianapolis 500 is traditionally run on which U.S. holiday weekend?',
    options: ['Fourth of July', 'Labor Day', 'Easter', 'Memorial Day'],
    answer: 3,
    explanation:
      'Before the start the crowd hears "Back Home Again in Indiana", a song Jim Nabors sang at the race for decades.',
    imageId: 'us-venue-114',
  },
  {
    id: 'indy-08',
    question: 'Rick Mears holds the Indianapolis 500 record for pole positions. How many did he win?',
    options: ['6', '4', '5', '8'],
    answer: 0,
    explanation:
      'Mears started from pole in 1979, 1982, 1986, 1988, 1989 and 1991. He won the race four times, the last of them in 1991.',
    imageId: 'us-story-218',
  },
  {
    id: 'indy-09',
    question: 'In 1987 Al Unser became the oldest winner of the Indianapolis 500. How old was he?',
    options: ['44', '47', '50', '52'],
    answer: 1,
    explanation:
      'He won days before his 48th birthday, in a Penske car that had been on show in a hotel lobby after he began the month without a ride.',
    imageId: 'us-venue-254',
  },
  {
    id: 'indy-10',
    question: 'How many cars traditionally take the green flag at the Indianapolis 500?',
    options: ['24', '30', '40', '33'],
    answer: 3,
    explanation:
      'The field lines up in 11 rows of three, unlike most races, which start two abreast.',
    imageId: 'us-venue-111',
  },
];

export default questions;
