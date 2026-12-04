import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'monaco-01',
    question: 'In which year was the first Monaco Grand Prix held on the streets of Monte Carlo?',
    options: ['1912', '1929', '1933', '1950'],
    answer: 1,
    explanation:
      'William Grover-Williams won that first race in a Bugatti. The layout through the town and around the harbour has changed remarkably little since.',
    imageId: '23',
  },
  {
    id: 'monaco-02',
    question: 'Which British driver earned the nickname "Mr Monaco" by winning the race five times in the 1960s?',
    options: ['Jackie Stewart', 'Jim Clark', 'Stirling Moss', 'Graham Hill'],
    answer: 3,
    explanation:
      'He won in 1963, 1964, 1965, 1968 and 1969. His record of five Monaco wins stood until Ayrton Senna took his sixth in 1993.',
    imageId: 's83',
  },
  {
    id: 'monaco-03',
    question: 'In 1955, which double world champion crashed through the barriers into Monaco harbour and swam to safety?',
    options: ['Alberto Ascari', 'Juan Manuel Fangio', 'Stirling Moss', 'Mike Hawthorn'],
    answer: 0,
    explanation:
      'He escaped with minor injuries from his Lancia, but four days later he was killed while testing a Ferrari sports car at Monza.',
    imageId: '28',
  },
  {
    id: 'monaco-04',
    question: 'Leading the 1988 Monaco Grand Prix by a huge margin, Ayrton Senna crashed into the barrier at which corner?',
    options: ['Sainte Devote', 'Mirabeau', 'Portier', 'Tabac'],
    answer: 2,
    explanation:
      'The mistake handed victory to his McLaren teammate Alain Prost. A furious Senna walked away from the car to his apartment nearby instead of returning to the pits.',
    imageId: 's89',
  },
  {
    id: 'monaco-05',
    question: 'Graham Hill is the only driver to win the Monaco Grand Prix, the Indianapolis 500 and which race, the three legs of the Triple Crown of Motorsport?',
    options: ['Daytona 500', '24 Hours of Le Mans', 'Bathurst 1000', '12 Hours of Sebring'],
    answer: 1,
    explanation:
      'He won at Indianapolis as a rookie in 1966 and completed the set at Le Mans in 1972, sharing a Matra with Henri Pescarolo.',
    imageId: 'us-venue-109',
  },
  {
    id: 'monaco-06',
    question: 'The famous tunnel on the Monaco circuit runs underneath what?',
    options: ['The royal palace', 'The casino', 'The harbour', 'A hotel'],
    answer: 3,
    explanation:
      'The tunnel passes beneath the Fairmont hotel. Drivers burst out of the gloom into bright daylight at one of the fastest points of the lap before braking for the harbour chicane.',
    imageId: 's96',
  },
  {
    id: 'monaco-07',
    question: 'The first corner after the start at Monaco is named after which saint, the patron of the principality?',
    options: ['Sainte Devote', 'Saint Nicolas', 'Sainte Agnes', 'Saint Michel'],
    answer: 0,
    explanation:
      'A small chapel dedicated to her stands right beside the corner. The tight right-hander is a notorious spot for first-lap collisions.',
    imageId: 's97',
  },
  {
    id: 'monaco-08',
    question: 'Olivier Panis won a chaotic, rain-hit Monaco Grand Prix in 1996 driving for which team?',
    options: ['Prost', 'Tyrrell', 'Jordan', 'Ligier'],
    answer: 3,
    explanation:
      'Panis started 14th and only three cars were still running at the finish. It was the last Grand Prix win for the French team.',
    imageId: 'us-story-220',
  },
  {
    id: 'monaco-09',
    question: 'In qualifying for the 2006 race, Michael Schumacher stopped his Ferrari on track and was sent to the back of the grid. At which corner did he park?',
    options: ['Casino Square', 'Rascasse', 'Portier', 'Mirabeau'],
    answer: 1,
    explanation:
      'Stewards ruled he had stopped deliberately to spoil the final laps of his rivals. He was stripped of all his qualifying times, including provisional pole.',
    imageId: 's84',
  },
  {
    id: 'monaco-10',
    question: 'The 1984 Monaco Grand Prix was stopped early in heavy rain as rookie Ayrton Senna closed in on the leader. Who was declared the winner?',
    options: ['Niki Lauda', 'Nelson Piquet', 'Alain Prost', 'Keke Rosberg'],
    answer: 2,
    explanation:
      'Only half points were awarded because the race was cut short. That lost half point later cost him the title, which went to teammate Niki Lauda by half a point.',
    imageId: 's100',
  },
];

export default questions;
