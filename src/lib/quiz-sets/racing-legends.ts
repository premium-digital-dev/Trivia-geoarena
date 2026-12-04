import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'driver-01',
    question: 'During his record 27-win season in 1967, Richard Petty won how many races in a row?',
    options: ['7', '8', '10', '12'],
    answer: 2,
    explanation:
      'The streak ran from August to October and included the Southern 500 at Darlington, his only win in that race.',
    imageId: 'us-story-215',
  },
  {
    id: 'driver-02',
    question: 'Richard Petty\'s final race, at Atlanta in November 1992, was also the Cup debut of which future champion?',
    options: ['Jeff Gordon', 'Jimmie Johnson', 'Tony Stewart', 'Bobby Labonte'],
    answer: 0,
    explanation:
      'Alan Kulwicki clinched the title that day by leading one more lap than Bill Elliott, who won the race.',
    imageId: 'us-venue-254',
  },
  {
    id: 'driver-03',
    question: 'Which car number did Dale Earnhardt drive to six of his seven Cup titles?',
    options: ['43', '3', '8', '11'],
    answer: 1,
    explanation:
      'He drove Richard Childress\'s Chevrolet, and his 10 wins at Talladega are the most by any driver there.',
    imageId: 'us-athlete-117',
  },
  {
    id: 'driver-04',
    question: 'Dale Earnhardt was killed on the last lap of the 2001 Daytona 500. Which driver from his own team won the race?',
    options: ['Dale Earnhardt Jr.', 'Sterling Marlin', 'Michael Waltrip', 'Ken Schrader'],
    answer: 2,
    explanation:
      'It was Waltrip\'s first Cup win in his 463rd start, with Dale Earnhardt Jr. finishing second.',
    imageId: 'us-venue-110',
  },
  {
    id: 'driver-05',
    question: 'A.J. Foyt holds the record for consecutive starts in the Indianapolis 500. How many?',
    options: ['35', '30', '27', '40'],
    answer: 0,
    explanation:
      'His run lasted from 1958 to 1992, and as a team owner he won the race again in 1999 with Kenny Bräck.',
    imageId: 'us-venue-109',
  },
  {
    id: 'driver-06',
    question: 'A.J. Foyt was born and raised in which Texas city?',
    options: ['Dallas', 'San Antonio', 'Houston', 'Austin'],
    answer: 2,
    explanation:
      'He won the Indy 500 in front-engined roadsters in 1961 and 1964 and in rear-engined cars in 1967 and 1977.',
    imageId: 'us-venue-118',
  },
  {
    id: 'driver-07',
    question: 'After emigrating from Italy in 1955, Mario Andretti\'s family settled in which Pennsylvania town?',
    options: ['Bethlehem', 'Allentown', 'Reading', 'Nazareth'],
    answer: 3,
    explanation:
      'Mario and his twin brother Aldo started racing on local dirt tracks there. Mario\'s sons Michael and Jeff and Aldo\'s son John all later raced at Indianapolis.',
    imageId: 'us-venue-116',
  },
  {
    id: 'driver-08',
    question: 'After missing the Indy 500 field in 1976, Janet Guthrie made her Cup debut that year in which race?',
    options: ['The Southern 500', 'The World 600', 'The Daytona 500', 'The Firecracker 400'],
    answer: 1,
    explanation:
      'She finished 15th in the 600-mile race at Charlotte Motor Speedway, a year before she raced at both Daytona and Indianapolis.',
    imageId: 'us-venue-115',
  },
  {
    id: 'driver-09',
    question: 'When Wendell Scott won at Jacksonville in December 1963, which driver was first flagged as the winner?',
    options: ['Richard Petty', 'Ned Jarrett', 'Joe Weatherly', 'Buck Baker'],
    answer: 3,
    explanation:
      'Scott, the first Black driver to win a Cup race, was credited hours later after a scoring review, and NASCAR finally gave his family the trophy in 2021.',
    imageId: 'us-venue-117',
  },
  {
    id: 'driver-10',
    question: 'Who played Wendell Scott in the 1977 film "Greased Lightning"?',
    options: ['Bill Cosby', 'Richard Pryor', 'Redd Foxx', 'Sidney Poitier'],
    answer: 1,
    explanation:
      'Scott raced in the top series from 1961 to 1973, usually running his own cars on a shoestring budget.',
    imageId: 'us-venue-114',
  },
];

export default questions;
