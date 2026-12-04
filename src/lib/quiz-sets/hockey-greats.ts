import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'greats-01',
    question: 'How many goals did Wayne Gretzky score in his record 1981-82 season?',
    options: ['76', '87', '92', '85'],
    answer: 2,
    explanation:
      'He also reached 50 goals in just 39 games that season, shattering the old "50 in 50" benchmark.',
    imageId: 'us-venue-065',
  },
  {
    id: 'greats-02',
    question: 'What is Wayne Gretzky\'s single-season points record, set in 1985-86?',
    options: ['199', '205', '212', '215'],
    answer: 3,
    explanation:
      'That season he had 163 assists, which alone would have been enough to lead the league in points.',
    imageId: 'us-venue-091',
  },
  {
    id: 'greats-03',
    question: 'What is a "Gordie Howe hat trick"?',
    options: ['Three goals in one period', 'A goal, an assist and a fight', 'A goal in three straight games', 'A goal, a penalty and a blocked shot'],
    answer: 1,
    explanation:
      'Howe played pro hockey in five different decades and finished with the Hartford Whalers in 1979-80, at age 52.',
    imageId: 'us-venue-069',
  },
  {
    id: 'greats-04',
    question: 'Gordie Howe came out of retirement in 1973 to play alongside his sons Mark and Marty for which WHA team?',
    options: ['Houston Aeros', 'New England Whalers', 'Winnipeg Jets', 'Quebec Nordiques'],
    answer: 0,
    explanation:
      'The Aeros won the league\'s Avco Cup in 1974 and 1975, and Howe was named the league\'s MVP in 1974.',
    imageId: 'us-venue-076',
  },
  {
    id: 'greats-05',
    question: 'Bobby Orr led the league in scoring as a defenseman. How many scoring titles did he win?',
    options: ['One', 'Two', 'Three', 'Four'],
    answer: 1,
    explanation:
      'He won in 1969-70 and 1974-75. In 1970 he also took the Norris, Hart and Conn Smythe trophies, four major awards in one season.',
    imageId: 'us-venue-059',
  },
  {
    id: 'greats-06',
    question: 'In March 1993 Mario Lemieux returned to play on the same day as his final radiation treatment. What illness had he been treated for?',
    options: ['Leukemia', 'Testicular cancer', 'Hodgkin\'s lymphoma', 'Melanoma'],
    answer: 2,
    explanation:
      'He flew to Philadelphia and had a goal and an assist that night, then went on to win the scoring title.',
    imageId: 'us-venue-082',
  },
  {
    id: 'greats-07',
    question: 'On his first NHL shift in 1984, Mario Lemieux stole the puck from which Boston star and scored on his first shot?',
    options: ['Barry Pederson', 'Rick Middleton', 'Terry O\'Reilly', 'Ray Bourque'],
    answer: 3,
    explanation:
      'Lemieux went in alone and beat goalie Pete Peeters. He finished his career with 690 goals, all for Pittsburgh.',
    imageId: 'us-venue-084',
  },
  {
    id: 'greats-08',
    question: 'How many career shutouts did goalie Terry Sawchuk record, a mark that stood for decades?',
    options: ['103', '94', '110', '85'],
    answer: 0,
    explanation:
      'Martin Brodeur passed the record in 2009. Sawchuk won four Stanley Cups, three with Detroit and one with Toronto in 1967.',
    imageId: 'us-venue-070',
  },
  {
    id: 'greats-09',
    question: 'Jacques Plante began wearing a mask for good on November 1, 1959, after a shot cut his face. Which Rangers star took that shot?',
    options: ['Harry Howell', 'Andy Bathgate', 'Camille Henry', 'Dean Prentice'],
    answer: 1,
    explanation:
      'Plante came back wearing a homemade mask at Madison Square Garden, and coach Toe Blake let him keep it after Montreal won.',
    imageId: 'us-venue-057',
  },
  {
    id: 'greats-10',
    question: 'In 2000 the league retired which jersey number for every team in Wayne Gretzky\'s honor?',
    options: ['9', '66', '19', '99'],
    answer: 3,
    explanation:
      'Gretzky picked it as a junior because No. 9, worn by his idol Gordie Howe, was already taken.',
    imageId: 'us-story-020',
  },
];

export default questions;
