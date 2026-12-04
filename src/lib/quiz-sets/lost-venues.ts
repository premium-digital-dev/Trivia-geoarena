import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'lost-01',
    question: 'After which season did the Dodgers leave Ebbets Field and Brooklyn for Los Angeles?',
    options: ['1947', '1951', '1957', '1962'],
    answer: 2,
    explanation:
      'The Dodgers played their last game at Ebbets Field in September 1957. The ballpark was torn down in 1960 and the site became apartment buildings.',
    imageId: 'us-story-209',
  },
  {
    id: 'lost-02',
    question: 'The Houston Astrodome gave its name to which invention?',
    options: ['AstroTurf', 'The instant replay', 'The video scoreboard', 'The retractable roof'],
    answer: 0,
    explanation:
      'It was the first domed stadium in the majors. When the grass died under its roof, a new artificial surface was laid and named AstroTurf.',
    imageId: 'us-venue-408',
  },
  {
    id: 'lost-03',
    question: 'Seattle\'s Kingdome was home to the Mariners and which NFL team?',
    options: ['San Francisco 49ers', 'Seattle Seahawks', 'Oakland Raiders', 'Los Angeles Rams'],
    answer: 1,
    explanation:
      'The Seahawks and Mariners both started out in the Kingdome in the 1970s. The concrete dome was brought down by implosion in 2000.',
    imageId: 'us-story-213',
  },
  {
    id: 'lost-04',
    question: 'What stopped the 1989 World Series at Candlestick Park just before Game 3?',
    options: ['A power failure', 'A fire in the stands', 'A thick fog', 'An earthquake'],
    answer: 3,
    explanation:
      'The Loma Prieta earthquake struck minutes before the first pitch. The Series between the Giants and A\'s resumed ten days later.',
    imageId: 'us-story-006',
  },
  {
    id: 'lost-05',
    question: 'Philadelphia\'s Shibe Park was later renamed after which long-time manager?',
    options: ['Connie Mack', 'Casey Stengel', 'John McGraw', 'Joe McCarthy'],
    answer: 0,
    explanation:
      'Mack managed the Athletics for 50 seasons, from 1901 to 1950. The park became Connie Mack Stadium in 1953 and closed in 1970.',
    imageId: 'us-venue-403',
  },
  {
    id: 'lost-06',
    question: 'What was unusual about the roof of Texas Stadium, the old home of the Cowboys?',
    options: ['It was made of glass', 'It had a hole over the field', 'It could slide open', 'It was painted with a giant star'],
    answer: 1,
    explanation:
      'The open roof kept the stands dry but left the field open to the sky. Fans liked to say the hole was there so God could watch his favorite team.',
    imageId: 'us-venue-410',
  },
  {
    id: 'lost-07',
    question: 'A 1979 promotion at Comiskey Park ended in a forfeit after fans blew up crates of what?',
    options: ['Rival jerseys', 'Fireworks', 'Disco records', 'Old baseball cards'],
    answer: 2,
    explanation:
      'Disco Demolition Night drew thousands onto the field after the records were blown up between games of a doubleheader. The White Sox had to forfeit the second game.',
    imageId: 'us-story-201',
  },
  {
    id: 'lost-08',
    question: 'Kezar Stadium in Golden Gate Park was the first home of which NFL team?',
    options: ['Oakland Raiders', 'Los Angeles Rams', 'Seattle Seahawks', 'San Francisco 49ers'],
    answer: 3,
    explanation:
      'The 49ers played at Kezar from 1946 to 1970 before moving to Candlestick Park. The old stadium was replaced by a much smaller one on the same site.',
    imageId: 'us-venue-133',
  },
  {
    id: 'lost-09',
    question: 'The Phillies won their first World Series at Veterans Stadium. In which year?',
    options: ['1950', '1993', '2008', '1980'],
    answer: 3,
    explanation:
      'Tug McGraw struck out Willie Wilson to end Game 6 against the Royals. It was the franchise\'s first title after 97 years of trying.',
    imageId: 'us-venue-407',
  },
  {
    id: 'lost-10',
    question: 'Which soccer legend played his farewell game at Giants Stadium in 1977?',
    options: ['Pele', 'Diego Maradona', 'Zinedine Zidane', 'Ronaldo'],
    answer: 0,
    explanation:
      'Pele played one half for the New York Cosmos and one for Santos, his old Brazilian club, in front of more than 75,000 fans.',
    imageId: 'us-venue-411',
  },
];

export default questions;
