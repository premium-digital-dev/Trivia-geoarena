import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'samerica-01',
    question: 'Boca Juniors\' stadium is nicknamed "La Bombonera". What does the name mean?',
    options: ['The fire station', 'The chocolate box', 'The bomb shelter', 'The pressure cooker'],
    answer: 1,
    explanation:
      'The boxy shape, with three steep stands and one flat side, reminded people of a box of chocolates. The stadium opened in 1940.',
    imageId: '20',
  },
  {
    id: 'samerica-02',
    question: 'Who scored twice for Argentina in the 1978 World Cup final at El Monumental in Buenos Aires?',
    options: ['Daniel Passarella', 'Osvaldo Ardiles', 'Leopoldo Luque', 'Mario Kempes'],
    answer: 3,
    explanation:
      'Kempes also finished as the tournament\'s top scorer. Argentina beat the Netherlands 3-1 after extra time for their first world title.',
    imageId: 'e11',
  },
  {
    id: 'samerica-03',
    question: 'Rio de Janeiro\'s Maracana was built for which World Cup?',
    options: ['1950', '1938', '1962', '2014'],
    answer: 0,
    explanation:
      'It opened in June 1950, and about 200,000 people packed in for the deciding match against Uruguay, one of the biggest crowds in football history.',
    imageId: '7',
  },
  {
    id: 'samerica-04',
    question: 'Pele scored his 1,000th goal at the Maracana in 1969. Which club was he playing for?',
    options: ['Flamengo', 'Botafogo', 'Santos', 'Vasco da Gama'],
    answer: 2,
    explanation:
      'He scored it from the penalty spot against Vasco da Gama. Pele spent almost his whole Brazilian career at Santos before joining the New York Cosmos.',
    imageId: 's106',
  },
  {
    id: 'samerica-05',
    question: 'Which club has won the Copa Libertadores the most times, with seven titles?',
    options: ['Boca Juniors', 'Penarol', 'River Plate', 'Independiente'],
    answer: 3,
    explanation:
      'Independiente of Avellaneda won seven between 1964 and 1984, including four in a row from 1972 to 1975.',
    imageId: 's75',
  },
  {
    id: 'samerica-06',
    question: 'The South American Championship, now the Copa America, was first held in which year?',
    options: ['1930', '1916', '1951', '1975'],
    answer: 1,
    explanation:
      'It is the oldest continental tournament for national teams. Uruguay won the first edition, held in Argentina.',
    imageId: 's78',
  },
  {
    id: 'samerica-07',
    question: 'Bolivia\'s Estadio Hernando Siles in La Paz is famous for its altitude. Roughly how high is it?',
    options: ['About 1,600 metres', 'About 2,600 metres', 'About 3,600 metres', 'About 4,600 metres'],
    answer: 2,
    explanation:
      'At about 3,640 m above sea level, the thin air leaves visiting teams gasping, and Bolivia has beaten Brazil and Argentina there.',
    imageId: 's67',
  },
  {
    id: 'samerica-08',
    question: 'Brazil won the 1962 World Cup final at Santiago\'s Estadio Nacional. Who did they beat?',
    options: ['Czechoslovakia', 'England', 'Yugoslavia', 'Hungary'],
    answer: 0,
    explanation:
      'Brazil won 3-1 to retain the title, with Garrincha the star after Pele was injured early in the tournament. Hosts Chile finished third.',
    imageId: 's55',
  },
  {
    id: 'samerica-09',
    question: 'Alberto Spencer, the all-time top scorer in the Copa Libertadores, came from which country?',
    options: ['Uruguay', 'Ecuador', 'Paraguay', 'Colombia'],
    answer: 1,
    explanation:
      'Spencer scored 54 Libertadores goals, most of them for Penarol of Montevideo, with whom he won the cup three times.',
    imageId: 's79',
  },
  {
    id: 'samerica-10',
    question: 'Rio\'s Estadio Nilton Santos is named after a Botafogo full-back. Which two World Cups did he win?',
    options: ['1962 and 1970', '1970 and 1994', '1958 and 1962', '1994 and 2002'],
    answer: 2,
    explanation:
      'Nilton Santos played his whole club career at Botafogo, from 1948 to 1964, and is remembered as one of the first attacking full-backs.',
    imageId: 's107',
  },
];

export default questions;
