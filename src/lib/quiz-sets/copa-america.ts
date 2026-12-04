import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'copa-01',
    question: 'Which nation won the first South American Championship, held in Argentina in 1916?',
    options: ['Argentina', 'Uruguay', 'Brazil', 'Chile'],
    answer: 1,
    explanation:
      'Only four teams took part, and the deciding match against the hosts in Buenos Aires finished 0-0. The tournament was renamed the Copa America in 1975.',
    imageId: 'e10',
  },
  {
    id: 'copa-02',
    question: 'Who scored the extra-time winner as Brazil beat Uruguay in a playoff to claim their first title in 1919?',
    options: ['Leonidas', 'Zizinho', 'Domingos da Guia', 'Arthur Friedenreich'],
    answer: 3,
    explanation:
      'Brazil were hosting the tournament in Rio de Janeiro. Friedenreich, the son of a German father and a Black Brazilian mother, became one of the first stars of Brazilian football.',
    imageId: 's107',
  },
  {
    id: 'copa-03',
    question: 'Brazil won the 1949 title on home soil after thrashing which team 7-0 in a deciding playoff?',
    options: ['Uruguay', 'Argentina', 'Paraguay', 'Peru'],
    answer: 2,
    explanation:
      'The two sides had finished level on points at the top of the table. It was Brazil\'s first South American title in 27 years.',
    imageId: 's106',
  },
  {
    id: 'copa-04',
    question: 'Which two CONCACAF nations became the first invited guests at the Copa America, in Ecuador in 1993?',
    options: ['Mexico and Costa Rica', 'Mexico and the USA', 'The USA and Canada', 'Mexico and Jamaica'],
    answer: 1,
    explanation:
      'The expansion made room for a 12-team tournament. Mexico reached the final, where they lost 2-1 to Argentina.',
    imageId: 's64',
  },
  {
    id: 'copa-05',
    question: 'Which Asian nation became the first guest from outside the Americas, at the 1999 Copa America in Paraguay?',
    options: ['Japan', 'South Korea', 'China', 'Saudi Arabia'],
    answer: 0,
    explanation:
      'They went out in the group stage. Brazil won that tournament, with Rivaldo and Ronaldo sharing the scoring honours.',
    imageId: 's77',
  },
  {
    id: 'copa-06',
    question: 'Colombia won the 2001 Copa America on home soil after conceding how many goals in six matches?',
    options: ['One', 'Two', 'None', 'Three'],
    answer: 2,
    explanation:
      'Defender Ivan Cordoba headed the only goal of the final against Mexico in Bogota. It was the first Copa America title in Colombia\'s history.',
    imageId: 's75',
  },
  {
    id: 'copa-07',
    question: 'Who scored the winning penalty, a cheeky chip down the middle, as hosts Chile won their first Copa America in 2015?',
    options: ['Arturo Vidal', 'Eduardo Vargas', 'Gary Medel', 'Alexis Sanchez'],
    answer: 3,
    explanation:
      'Chile beat Argentina in the shootout after a 0-0 draw at the Estadio Nacional in Santiago. A year later they beat Argentina on penalties in the final again.',
    imageId: 's55',
  },
  {
    id: 'copa-08',
    question: 'Chile beat Argentina on penalties in the final of the 2016 Copa America Centenario, held in the United States, at which stadium?',
    options: ['Rose Bowl', 'MetLife Stadium', 'Soldier Field', 'Levi\'s Stadium'],
    answer: 1,
    explanation:
      'Lionel Messi missed in the shootout and briefly announced his international retirement afterwards. The tournament marked 100 years since the first South American Championship.',
    imageId: 'us-venue-017',
  },
  {
    id: 'copa-09',
    question: 'Which reigning Asian champions were invited to the 2019 Copa America in Brazil?',
    options: ['Qatar', 'Saudi Arabia', 'Iran', 'South Korea'],
    answer: 0,
    explanation:
      'They had won the Asian Cup earlier that year and were preparing to host the 2022 World Cup. They went out in the group stage with a draw and two defeats.',
    imageId: '34',
  },
  {
    id: 'copa-10',
    question: 'Who scored the only goal of the 2021 final at the Maracana, as Lionel Messi\'s Argentina beat Brazil?',
    options: ['Lautaro Martinez', 'Rodrigo De Paul', 'Angel Di Maria', 'Lionel Messi'],
    answer: 2,
    explanation:
      'His first-half lob gave Messi his first major trophy with Argentina. It was the country\'s first senior title since the 1993 Copa America.',
    imageId: '7',
  },
];

export default questions;
