import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'wcf-01',
    question: 'Uruguay won the first World Cup final in Montevideo in 1930 by beating which team 4-2?',
    options: ['Brazil', 'Argentina', 'United States', 'Yugoslavia'],
    answer: 1,
    explanation:
      'The two sides could not agree on a ball, so Argentina\'s was used in the first half and Uruguay\'s in the second. Argentina led 2-1 at half-time.',
    imageId: 'e10',
  },
  {
    id: 'wcf-02',
    question: 'The 1950 World Cup in Brazil had no official final. How was the title decided?',
    options: ['A two-legged final', 'A final group of four teams', 'A replay at a neutral ground', 'A drawing of lots'],
    answer: 1,
    explanation:
      'Uruguay, Brazil, Sweden and Spain played a final round-robin. Brazil needed only a draw in the last match at the Maracana but lost 2-1.',
    imageId: '7',
  },
  {
    id: 'wcf-03',
    question: 'Which linesman signalled that Geoff Hurst\'s shot off the crossbar had crossed the line in the 1966 final?',
    options: ['Gottfried Dienst', 'Ken Aston', 'Lev Yashin', 'Tofiq Bahramov'],
    answer: 3,
    explanation:
      'Swiss referee Gottfried Dienst consulted Bahramov before awarding the goal. The national stadium in Baku, Azerbaijan, now bears the linesman\'s name.',
    imageId: 'e7',
  },
  {
    id: 'wcf-04',
    question: 'Which Brazil captain lifted the World Cup at the Rose Bowl in 1994?',
    options: ['Romario', 'Cafu', 'Bebeto', 'Dunga'],
    answer: 3,
    explanation:
      'Dunga also scored in the penalty shootout against Italy. Romario won the Golden Ball as the tournament\'s best player.',
    imageId: '32',
  },
  {
    id: 'wcf-05',
    question: 'Zinedine Zidane\'s extra-time header in the 2006 final was tipped over the bar by which goalkeeper?',
    options: ['Gianluigi Buffon', 'Angelo Peruzzi', 'Francesco Toldo', 'Walter Zenga'],
    answer: 0,
    explanation:
      'Zidane had already scored with a chipped penalty early in the game. Minutes after Buffon\'s save, he was sent off.',
    imageId: 'a1',
  },
  {
    id: 'wcf-06',
    question: 'In 1958 a 17-year-old Pele scored twice in a 5-2 World Cup final win over which team?',
    options: ['France', 'Sweden', 'West Germany', 'Wales'],
    answer: 1,
    explanation:
      'Brazil beat the hosts in Solna to win their first title. Pele had scored his first World Cup goal against Wales at the Ullevi in Gothenburg.',
    imageId: 'a15',
  },
  {
    id: 'wcf-07',
    question: 'Who scored West Germany\'s winning goal against the Netherlands in the 1974 final in Munich?',
    options: ['Paul Breitner', 'Gerd Muller', 'Franz Beckenbauer', 'Uli Hoeness'],
    answer: 1,
    explanation:
      'Johan Neeskens put the Dutch ahead from the spot before a German player had touched the ball. Breitner equalised with another penalty before Muller\'s winner.',
    imageId: '6',
  },
  {
    id: 'wcf-08',
    question: 'Which Brazil striker suffered a mysterious fit hours before the 1998 final at the Stade de France, but still played?',
    options: ['Rivaldo', 'Bebeto', 'Romario', 'Ronaldo'],
    answer: 3,
    explanation:
      'Ronaldo was left off the first team sheet, then restored to it before kick-off. France won 3-0 with two headers from Zinedine Zidane.',
    imageId: '2',
  },
  {
    id: 'wcf-09',
    question: 'Who scored Germany\'s extra-time winner against Argentina in the 2014 final at the Maracana?',
    options: ['Mario Gotze', 'Thomas Muller', 'Miroslav Klose', 'Andre Schurrle'],
    answer: 0,
    explanation:
      'Substitute Gotze controlled Schurrle\'s cross on his chest and volleyed it in. Germany became the first European team to win a World Cup in the Americas.',
    imageId: '33',
  },
  {
    id: 'wcf-10',
    question: 'Whose wild, tearful goal celebration became the defining image of Italy\'s 3-1 win in the 1982 final in Madrid?',
    options: ['Paolo Rossi', 'Alessandro Altobelli', 'Marco Tardelli', 'Dino Zoff'],
    answer: 2,
    explanation:
      'Rossi opened the scoring and finished as the tournament\'s top scorer with six goals. Captain Dino Zoff, aged 40, lifted the trophy.',
    imageId: '1',
  },
];

export default questions;
