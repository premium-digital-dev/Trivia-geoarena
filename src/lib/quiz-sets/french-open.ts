import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'roland-01',
    question: 'How many French Open singles titles did Bjorn Borg win?',
    options: ['4', '5', '7', '6'],
    answer: 3,
    explanation:
      'He won in 1974 and 1975 and then four in a row from 1978 to 1981. He walked away from top-level tennis at just 26.',
    imageId: 's101',
  },
  {
    id: 'roland-02',
    question: 'In 1989, a cramping 17-year-old Michael Chang served underarm during a five-set fourth-round win over which world No. 1?',
    options: ['Ivan Lendl', 'Stefan Edberg', 'Boris Becker', 'Mats Wilander'],
    answer: 0,
    explanation:
      'Chang went on to beat Stefan Edberg in the final. He remains the youngest man to win a Grand Slam singles title.',
    imageId: 'us-venue-131',
  },
  {
    id: 'roland-03',
    question: 'Chris Evert won how many French Open singles titles between 1974 and 1986?',
    options: ['Five', 'Seven', 'Six', 'Eight'],
    answer: 1,
    explanation:
      'Her last title came in 1986, when she beat Martina Navratilova in the final. She was famous for her patience from the baseline on clay.',
    imageId: 'us-athlete-102',
  },
  {
    id: 'roland-04',
    question: 'In the 1988 French Open final, Steffi Graf beat Natasha Zvereva by what score?',
    options: ['6-1, 6-0', '6-2, 6-0', '6-0, 6-0', '6-0, 6-1'],
    answer: 2,
    explanation:
      'The final lasted barely half an hour, one of the shortest Grand Slam finals on record. Graf went on to win all four majors that year.',
    imageId: 's104',
  },
  {
    id: 'roland-05',
    question: 'Who handed Rafael Nadal his first ever defeat at Roland Garros, in the fourth round in 2009?',
    options: ['Roger Federer', 'Robin Soderling', 'Novak Djokovic', 'David Ferrer'],
    answer: 1,
    explanation:
      'The Swede ended a run of 31 straight wins in Paris. Roger Federer then took the title, the only French Open of his career.',
    imageId: 's103',
  },
  {
    id: 'roland-06',
    question: 'The Roland Garros stadium was built in 1928 so that France could defend which trophy, won by its "Four Musketeers"?',
    options: ['Wightman Cup', 'Federation Cup', 'Davis Cup', 'Olympic tennis title'],
    answer: 2,
    explanation:
      'Lacoste, Borotra, Cochet and Brugnon had won it in Philadelphia in 1927. The men\'s singles trophy is named the Coupe des Mousquetaires in their honour.',
    imageId: 'us-story-223',
  },
  {
    id: 'roland-07',
    question: 'The women\'s singles trophy and the second-biggest court at Roland Garros are both named after which French champion?',
    options: ['Amelie Mauresmo', 'Mary Pierce', 'Francoise Durr', 'Suzanne Lenglen'],
    answer: 3,
    explanation:
      'She was the first great star of women\'s tennis and won Wimbledon six times between 1919 and 1925.',
    imageId: '9',
  },
  {
    id: 'roland-08',
    question: 'Which three-time champion drew a giant heart in the clay of the main court after saving a match point in 2001?',
    options: ['Carlos Moya', 'Juan Carlos Ferrero', 'Gustavo Kuerten', 'Albert Costa'],
    answer: 2,
    explanation:
      'The Brazilian won in 1997, 2000 and 2001. In 1997 he took the title while ranked 66th in the world.',
    imageId: 's105',
  },
  {
    id: 'roland-09',
    question: 'The red surface at Roland Garros gets its colour from a thin top layer of what?',
    options: ['Crushed brick', 'Red sand', 'Iron ore', 'Painted concrete'],
    answer: 0,
    explanation:
      'The brick dust sits on top of layers of crushed limestone and gravel. The slow, high bounce it produces rewards long baseline rallies.',
    imageId: 'e14',
  },
  {
    id: 'roland-10',
    question: 'Andre Agassi completed his career Grand Slam at the 1999 French Open by coming back from two sets down against whom?',
    options: ['Yevgeny Kafelnikov', 'Andrei Medvedev', 'Gustavo Kuerten', 'Alex Corretja'],
    answer: 1,
    explanation:
      'The Ukrainian won the first two sets easily before Agassi fought back to win in five. It made Agassi only the fifth man to win all four majors.',
    imageId: 's102',
  },
];

export default questions;
