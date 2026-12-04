import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'speedway-01',
    question: 'What does the winner of the Indianapolis 500 traditionally drink in Victory Lane?',
    options: ['Champagne', 'Milk', 'Lemonade', 'Orange juice'],
    answer: 1,
    explanation:
      'Louis Meyer asked for a glass of buttermilk after winning in 1936, and a dairy sponsor soon turned the bottle of milk into a fixture of the race.',
    imageId: 'us-venue-109',
  },
  {
    id: 'speedway-02',
    question: 'Who became the first driver to win the Indianapolis 500 four times?',
    options: ['A.J. Foyt', 'Mario Andretti', 'Al Unser', 'Rick Mears'],
    answer: 0,
    explanation:
      'The Texan won in 1961, 1964, 1967 and 1977. Al Unser and Rick Mears later matched his four wins, but nobody had done it before Foyt.',
    imageId: 'us-venue-118',
  },
  {
    id: 'speedway-03',
    question: 'How many NASCAR Cup Series races did Richard Petty win in his career?',
    options: ['105', '150', '200', '250'],
    answer: 2,
    explanation:
      'The King won his 200th and final race at Daytona on July 4, 1984, with President Ronald Reagan watching. He also won the Daytona 500 a record seven times.',
    imageId: 'us-venue-110',
  },
  {
    id: 'speedway-04',
    question: 'Talladega Superspeedway, opened in 1969, is in which state?',
    options: ['Georgia', 'Tennessee', 'Mississippi', 'Alabama'],
    answer: 3,
    explanation:
      'At 2.66 miles, Talladega is the longest oval on the NASCAR calendar, and its steep banking makes for huge packs of cars running side by side.',
    imageId: 'us-athlete-117',
  },
  {
    id: 'speedway-05',
    question: 'Darlington Raceway in South Carolina is famously nicknamed what?',
    options: ['The Brickyard', 'The Lady in Black', 'The Monster Mile', 'The Last Great Colosseum'],
    answer: 1,
    explanation:
      'Darlington is also called "The Track Too Tough to Tame". Its egg-shaped layout hosted the first Southern 500 in 1950, NASCAR\'s first 500-mile race on pavement.',
    imageId: 'us-story-215',
  },
  {
    id: 'speedway-06',
    question: 'Pocono Raceway in Pennsylvania is nicknamed the Tricky Triangle. How many turns does it have?',
    options: ['Three', 'Four', 'Five', 'Six'],
    answer: 0,
    explanation:
      'The 2.5-mile track has just three corners, and each one has a different banking and shape, so no single car setup suits them all.',
    imageId: 'us-venue-116',
  },
  {
    id: 'speedway-07',
    question: 'How many laps of the 2.5-mile oval make up the Indianapolis 500?',
    options: ['150', '250', '200', '500'],
    answer: 2,
    explanation:
      'Two hundred laps of 2.5 miles make the 500 miles. The Speedway got its "Brickyard" nickname from the 3.2 million bricks laid on the track in 1909.',
    imageId: 'us-venue-117',
  },
  {
    id: 'speedway-08',
    question: 'Which driver won five NASCAR Cup championships in a row, from 2006 to 2010?',
    options: ['Jeff Gordon', 'Tony Stewart', 'Dale Earnhardt Jr.', 'Jimmie Johnson'],
    answer: 3,
    explanation:
      'No one else has won more than three Cup titles in a row. Johnson added two more in 2013 and 2016 to tie the record of seven held by Richard Petty and Dale Earnhardt.',
    imageId: 'us-venue-254',
  },
  {
    id: 'speedway-09',
    question: 'In 1977, who became the first woman to race in both the Indianapolis 500 and the Daytona 500?',
    options: ['Danica Patrick', 'Lyn St. James', 'Janet Guthrie', 'Sarah Fisher'],
    answer: 2,
    explanation:
      'Guthrie, an aerospace engineer, finished 12th at Daytona that February and was top rookie. A year later she finished ninth at Indianapolis.',
    imageId: 'us-venue-112',
  },
  {
    id: 'speedway-10',
    question: 'Which driver won the Daytona 500 in 1967 and the Indianapolis 500 in 1969?',
    options: ['Mario Andretti', 'Parnelli Jones', 'Bobby Unser', 'Johnny Rutherford'],
    answer: 0,
    explanation:
      'Andretti is one of the most versatile drivers ever. He also won the Formula One world championship in 1978.',
    imageId: 'us-venue-114',
  },
];

export default questions;
