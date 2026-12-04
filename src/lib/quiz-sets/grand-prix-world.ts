import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'prix-01',
    question: 'Who won the first ever Formula One World Championship race, at Silverstone in 1950?',
    options: ['Juan Manuel Fangio', 'Alberto Ascari', 'Giuseppe Farina', 'Stirling Moss'],
    answer: 2,
    explanation:
      'Farina won the British Grand Prix for Alfa Romeo on a former wartime airfield, and later that year became the first world champion.',
    imageId: 's83',
  },
  {
    id: 'prix-02',
    question: 'Which driver holds the record for most Monaco Grand Prix wins, with six?',
    options: ['Ayrton Senna', 'Graham Hill', 'Michael Schumacher', 'Alain Prost'],
    answer: 0,
    explanation:
      'Senna won in 1987 and then five years in a row from 1989 to 1993. Graham Hill, known as Mr Monaco, won it five times in the 1960s.',
    imageId: '23',
  },
  {
    id: 'prix-03',
    question: 'Italy\'s Monza circuit, home of the Italian Grand Prix, is famously nicknamed what?',
    options: ['The Green Hell', 'The Temple of Speed', 'The Cathedral', 'The Brickyard'],
    answer: 1,
    explanation:
      'Opened in 1922 inside a royal park near Milan, Monza has long straights that give it the highest average lap speeds in Formula One.',
    imageId: '28',
  },
  {
    id: 'prix-04',
    question: 'Which famous corner at Spa-Francorchamps sends cars plunging downhill and then climbing steeply uphill?',
    options: ['Parabolica', 'Tamburello', 'Maggotts', 'Eau Rouge'],
    answer: 3,
    explanation:
      'The corner is named after a red-tinged stream that runs under the track. Spa, in the Ardennes forest, is the longest circuit on the calendar at about 7 km.',
    imageId: 's84',
  },
  {
    id: 'prix-05',
    question: 'What makes Japan\'s Suzuka circuit unusual among Formula One tracks?',
    options: ['It is a figure-eight layout', 'It is raced at night', 'It runs entirely on public roads', 'It has no right-hand corners'],
    answer: 0,
    explanation:
      'A bridge carries one part of the track over another. Suzuka was designed by Dutchman John Hugenholtz and opened in 1962 as a Honda test track.',
    imageId: 's85',
  },
  {
    id: 'prix-06',
    question: 'Michael Schumacher won five straight world titles from 2000 to 2004 with which team?',
    options: ['Benetton', 'McLaren', 'Ferrari', 'Williams'],
    answer: 2,
    explanation:
      'He sealed the 2001 title at the Hungaroring with four races to spare. His two earlier titles, in 1994 and 1995, came with Benetton.',
    imageId: 's92',
  },
  {
    id: 'prix-07',
    question: 'In 2008, Singapore\'s Marina Bay hosted Formula One\'s first ever what?',
    options: ['Street race', 'Night race', 'Sprint race', 'Race in Asia'],
    answer: 1,
    explanation:
      'Floodlights lining the street circuit let the race run after dark. Fernando Alonso won that first Singapore Grand Prix for Renault.',
    imageId: 's96',
  },
  {
    id: 'prix-08',
    question: 'The Interlagos circuit, home of the Brazilian Grand Prix, is in which city?',
    options: ['Rio de Janeiro', 'Brasilia', 'Belo Horizonte', 'Sao Paulo'],
    answer: 3,
    explanation:
      'Its name means "between lakes". Ayrton Senna won his home race there in 1991 and 1993, and the circuit is officially named after driver José Carlos Pace.',
    imageId: 's89',
  },
  {
    id: 'prix-09',
    question: 'What is the barrier at the final chicane of Montreal\'s Circuit Gilles Villeneuve nicknamed?',
    options: ['Wall of Champions', 'Wall of Fame', 'Wall of Death', 'Great Wall'],
    answer: 0,
    explanation:
      'In 1999 three world champions, Damon Hill, Michael Schumacher and Jacques Villeneuve, all crashed into it during the same race.',
    imageId: 's87',
  },
  {
    id: 'prix-10',
    question: 'The Dutch Grand Prix at Zandvoort returned in 2021. In which year had it last been held before that?',
    options: ['1979', '1985', '1991', '1997'],
    answer: 1,
    explanation:
      'Niki Lauda won the 1985 race, the last victory of his career. The 2021 return was won by home favourite Max Verstappen.',
    imageId: 's94',
  },
];

export default questions;
