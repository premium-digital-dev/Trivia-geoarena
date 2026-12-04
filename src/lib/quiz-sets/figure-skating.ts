import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'skate-01',
    question: 'Sonja Henie made her Olympic debut at Chamonix in 1924. How old was she?',
    options: ['9', '11', '13', '15'],
    answer: 1,
    explanation:
      'She finished last there, then won the next three Olympic titles. She later moved to Hollywood and became a film star.',
    imageId: '21',
  },
  {
    id: 'skate-02',
    question: 'At Oslo in 1952, Dick Button landed the first triple jump in competition. Which jump was it?',
    options: ['Salchow', 'Toe loop', 'Lutz', 'Loop'],
    answer: 3,
    explanation:
      'Four years earlier at St. Moritz he had landed the first double axel in competition, winning his first Olympic gold at 18.',
    imageId: 'us-venue-059',
  },
  {
    id: 'skate-03',
    question: 'Peggy Fleming won the only U.S. gold medal of the 1968 Winter Olympics. Which French city hosted them?',
    options: ['Grenoble', 'Albertville', 'Chamonix', 'Annecy'],
    answer: 0,
    explanation:
      'Her win came seven years after a 1961 plane crash in Belgium killed the entire U.S. figure skating team on its way to the World Championships.',
    imageId: 'us-venue-065',
  },
  {
    id: 'skate-04',
    question: 'Dorothy Hamill, whose short wedge haircut became a national craze, won Olympic gold in which city?',
    options: ['Sapporo', 'Grenoble', 'Innsbruck', 'Lake Placid'],
    answer: 2,
    explanation:
      'She won the 1976 title in Austria. Her signature move, a camel spin dropping into a sit spin, became known as the "Hamill camel".',
    imageId: 'us-venue-057',
  },
  {
    id: 'skate-05',
    question: 'Scott Hamilton won the men\'s title at Sarajevo in 1984. Who was the previous American man to win it, at Squaw Valley in 1960?',
    options: ['Hayes Alan Jenkins', 'David Jenkins', 'Dick Button', 'Ronnie Robertson'],
    answer: 1,
    explanation:
      'David Jenkins succeeded his older brother Hayes Alan Jenkins, the 1956 champion. Hamilton also won four straight world titles from 1981 to 1984.',
    imageId: 'us-story-003',
  },
  {
    id: 'skate-06',
    question: 'Katarina Witt won Olympic gold in 1984 and 1988 representing which country?',
    options: ['West Germany', 'Soviet Union', 'Czechoslovakia', 'East Germany'],
    answer: 3,
    explanation:
      'She was the first woman since Sonja Henie to defend the Olympic singles title. In 1988 she and American Debi Thomas both skated to music from "Carmen".',
    imageId: 'us-story-020',
  },
  {
    id: 'skate-07',
    question: 'In the 1988 "Battle of the Brians" at Calgary, which American beat Canada\'s Brian Orser for gold?',
    options: ['Paul Wylie', 'Christopher Bowman', 'Brian Boitano', 'Scott Hamilton'],
    answer: 2,
    explanation:
      'Orser, skating in front of a home crowd, took silver. Viktor Petrenko of the Soviet Union won the bronze.',
    imageId: 'e29',
  },
  {
    id: 'skate-08',
    question: 'Ice dancers Jayne Torvill and Christopher Dean, famous for their 1984 "Bolero", came from which English city?',
    options: ['Nottingham', 'Sheffield', 'Leicester', 'Birmingham'],
    answer: 0,
    explanation:
      'Their Bolero won gold at Sarajevo, where all nine judges gave them a perfect 6.0 for artistic impression.',
    imageId: 'us-story-019',
  },
  {
    id: 'skate-09',
    question: 'The axel jump is named after Axel Paulsen. What nationality was he?',
    options: ['Swedish', 'Norwegian', 'Danish', 'Finnish'],
    answer: 1,
    explanation:
      'He first performed it in 1882. It is the only jump taken off going forward, so even a single axel has one and a half turns.',
    imageId: 'us-out-010',
  },
  {
    id: 'skate-10',
    question: 'After the 2002 judging scandal, skating dropped the 6.0 scale for a points system. At which Winter Games was the new system first used?',
    options: ['Salt Lake City 2002', 'Vancouver 2010', 'Nagano 1998', 'Turin 2006'],
    answer: 3,
    explanation:
      'Under the International Judging System, each jump, spin and step sequence earns points. Japan\'s Shizuka Arakawa won the women\'s title in Turin under it.',
    imageId: 'us-venue-077',
  },
];

export default questions;
