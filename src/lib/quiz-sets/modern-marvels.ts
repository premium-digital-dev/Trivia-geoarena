import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'modern-01',
    question: 'The roof of Mercedes-Benz Stadium in Atlanta opens like what?',
    options: ['A clamshell', 'A camera aperture', 'A sliding barn door', 'A folding fan'],
    answer: 1,
    explanation:
      'Eight triangular panels slide out from the middle at the same time, like the lens of a camera. The stadium opened in 2017 for the Falcons and Atlanta United.',
    imageId: 'us-venue-014',
  },
  {
    id: 'modern-02',
    question: 'When Climate Pledge Arena was rebuilt in Seattle, which part of the old KeyArena was kept?',
    options: ['The court', 'The seats', 'The roof', 'The scoreboard'],
    answer: 2,
    explanation:
      'The landmark roof was propped up on temporary supports while a new, bigger bowl was dug out underneath. The NHL\'s Kraken moved in when it opened in 2021.',
    imageId: 'us-venue-068',
  },
  {
    id: 'modern-03',
    question: 'The Vegas Golden Knights, who play at T-Mobile Arena, reached the Stanley Cup Final in which season of their existence?',
    options: ['Their first', 'Their third', 'Their fifth', 'Their tenth'],
    answer: 0,
    explanation:
      'In 2018 they became the first expansion team in modern times to reach the Final in its first season. They won the Cup in 2023.',
    imageId: 'us-venue-087',
  },
  {
    id: 'modern-04',
    question: 'Since 2022, the grounds around Hard Rock Stadium have also hosted which event?',
    options: ['The Kentucky Derby', 'The Masters', 'The Boston Marathon', 'The Formula 1 Miami Grand Prix'],
    answer: 3,
    explanation:
      'A street-style circuit was built around the stadium, which is also home to the Dolphins, the Hurricanes and the Miami Open tennis tournament.',
    imageId: 'us-venue-007',
  },
  {
    id: 'modern-05',
    question: 'Which match of the 2026 FIFA World Cup was MetLife Stadium chosen to host?',
    options: ['The opening match', 'The final', 'The third-place match', 'Both semifinals'],
    answer: 1,
    explanation:
      'The final was played in East Rutherford, New Jersey, on July 19, 2026. The opening match was in Mexico City.',
    imageId: 'us-venue-015',
  },
  {
    id: 'modern-06',
    question: 'Before Chase Center opened in 2019, the Golden State Warriors played in which city?',
    options: ['San Jose', 'Sacramento', 'Oakland', 'Berkeley'],
    answer: 2,
    explanation:
      'The Warriors spent 47 seasons in Oakland, winning three titles there in four years before crossing the Bay Bridge to San Francisco.',
    imageId: 'us-venue-061',
  },
  {
    id: 'modern-07',
    question: 'About how high above sea level is Empower Field at Mile High in Denver?',
    options: ['2,640 feet', '4,000 feet', '7,500 feet', '5,280 feet'],
    answer: 3,
    explanation:
      'That is one mile, which is where the name comes from. Visiting teams often say they tire faster in the thin air.',
    imageId: 'us-venue-023',
  },
  {
    id: 'modern-08',
    question: 'Petco Park in San Diego built which historic building into its left-field corner?',
    options: ['The Western Metal Supply Co. building', 'An old train station', 'A Navy barracks', 'A cannery'],
    answer: 0,
    explanation:
      'The 1909 brick warehouse was saved and turned into suites, a shop and seats. Its corner serves as the left-field foul pole.',
    imageId: 'us-venue-046',
  },
  {
    id: 'modern-09',
    question: 'AT&T Stadium, home of the Dallas Cowboys, is in which city?',
    options: ['Dallas', 'Irving', 'Fort Worth', 'Arlington'],
    answer: 3,
    explanation:
      'The Cowboys moved to Arlington in 2009. Before that they played at Texas Stadium in Irving, the one with the hole in the roof.',
    imageId: 'us-venue-001',
  },
  {
    id: 'modern-10',
    question: 'Before it was renamed in 2021, Crypto.com Arena in Los Angeles was known as what?',
    options: ['The Forum', 'Staples Center', 'Pauley Pavilion', 'The Sports Arena'],
    answer: 1,
    explanation:
      'Staples Center opened in 1999 and was home to the Lakers, Clippers, Kings and Sparks. It was the Lakers\' home through all five of Kobe Bryant\'s titles.',
    imageId: 'us-venue-058',
  },
];

export default questions;
