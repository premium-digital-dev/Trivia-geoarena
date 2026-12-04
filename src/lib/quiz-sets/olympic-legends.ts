import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'olylegend-01',
    question: 'How many gold medals did Jesse Owens win at the 1936 Olympics in Berlin?',
    options: ['Two', 'Three', 'Four', 'Five'],
    answer: 2,
    explanation:
      'Owens won the 100 m, 200 m, long jump and 4x100 m relay in the Olympiastadion, under the eyes of Hitler\'s regime.',
    imageId: 'a1',
  },
  {
    id: 'olylegend-02',
    question: 'In the thin air of Mexico City in 1968, Bob Beamon smashed the world record in which event?',
    options: ['Long jump', 'Triple jump', 'High jump', '200 metres'],
    answer: 0,
    explanation:
      'Beamon jumped 8.90 m, beating the old record by 55 cm. His mark stood as the world record until 1991.',
    imageId: 's57',
  },
  {
    id: 'olylegend-03',
    question: 'How many gold medals did Mark Spitz win in the Munich pool in 1972?',
    options: ['Five', 'Six', 'Eight', 'Seven'],
    answer: 3,
    explanation:
      'Spitz set a world record in every one of his seven wins. Michael Phelps finally beat his tally with eight golds in Beijing in 2008.',
    imageId: 'a9',
  },
  {
    id: 'olylegend-04',
    question: 'Cathy Freeman lit the cauldron at the Sydney 2000 opening ceremony. Which event did she win later that fortnight?',
    options: ['200 metres', '400 metres', '800 metres', '400 metres hurdles'],
    answer: 1,
    explanation:
      'Freeman won the 400 m in a full-length hooded bodysuit in front of more than 110,000 people at Stadium Australia.',
    imageId: 'a7',
  },
  {
    id: 'olylegend-05',
    question: 'What time did Usain Bolt run to win the 100 metres at the Bird\'s Nest in Beijing in 2008?',
    options: ['9.58 seconds', '9.63 seconds', '9.69 seconds', '9.72 seconds'],
    answer: 2,
    explanation:
      'Bolt set a world record of 9.69 even though he slowed to celebrate before the line. He lowered it to 9.58 in Berlin a year later.',
    imageId: 'a3',
  },
  {
    id: 'olylegend-06',
    question: 'At the London 2012 Olympic Stadium, David Rudisha set a world record in which event?',
    options: ['400 metres', '800 metres', '1500 metres', '3000 metres steeplechase'],
    answer: 1,
    explanation:
      'The Kenyan led from the gun and won in 1:40.91, the first time anyone had run the 800 m in under 1:41.',
    imageId: 'a4',
  },
  {
    id: 'olylegend-07',
    question: 'At the Montreal Forum in 1976, who became the first gymnast to score a perfect 10 at the Olympics?',
    options: ['Olga Korbut', 'Nellie Kim', 'Ludmilla Tourischeva', 'Nadia Comaneci'],
    answer: 3,
    explanation:
      'Romania\'s Nadia Comaneci, aged 14, did it on the uneven bars. The scoreboard showed 1.00 because it was not built to display a 10.',
    imageId: 'e29',
  },
  {
    id: 'olylegend-08',
    question: 'At Helsinki in 1952, which runner won the 5,000 m, the 10,000 m and the marathon?',
    options: ['Emil Zatopek', 'Paavo Nurmi', 'Lasse Viren', 'Abebe Bikila'],
    answer: 0,
    explanation:
      'The Czechoslovak had never raced a marathon before, yet he won it by more than two minutes. No one else has won all three at one Games.',
    imageId: 'e28',
  },
  {
    id: 'olylegend-09',
    question: 'Abebe Bikila ran barefoot to win the 1960 Olympic marathon in Rome. Which country did he represent?',
    options: ['Kenya', 'Morocco', 'Ethiopia', 'Tanzania'],
    answer: 2,
    explanation:
      'Bikila was the first athlete from sub-Saharan Africa to win Olympic gold. He won the marathon again in Tokyo in 1964, that time in shoes.',
    imageId: 'e24',
  },
  {
    id: 'olylegend-10',
    question: 'Spyridon Louis won the first Olympic marathon at the 1896 Athens Games. Which country was he from?',
    options: ['Greece', 'United States', 'Hungary', 'France'],
    answer: 0,
    explanation:
      'The race finished inside the marble Panathenaic Stadium, and the crowd erupted when the water carrier from Marousi entered in front.',
    imageId: 's108',
  },
];

export default questions;
