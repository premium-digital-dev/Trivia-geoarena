import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'qb-01',
    question: 'Joe Namath guaranteed victory before Super Bowl III. Which heavily favored team did his Jets beat?',
    options: ['Green Bay Packers', 'Baltimore Colts', 'Dallas Cowboys', 'Minnesota Vikings'],
    answer: 1,
    explanation:
      'The Jets won 16-7 at Miami\'s Orange Bowl, the first Super Bowl win for the young AFL. Namath was named MVP without throwing a touchdown pass.',
    imageId: 'us-venue-015',
  },
  {
    id: 'qb-02',
    question: 'John Elway\'s famous "The Drive" against the Browns in Cleveland covered how many yards?',
    options: ['80', '92', '98', '99'],
    answer: 2,
    explanation:
      'It tied the AFC Championship Game in January 1987 with 37 seconds left. Denver then won 23-20 in overtime on a Rich Karlis field goal.',
    imageId: 'us-venue-023',
  },
  {
    id: 'qb-03',
    question: 'Joe Montana\'s pass to Dwight Clark, known as "The Catch", beat which team in the January 1982 NFC Championship?',
    options: ['Dallas Cowboys', 'Los Angeles Rams', 'Chicago Bears', 'Washington'],
    answer: 0,
    explanation:
      'The 49ers won 28-27 at Candlestick Park. Two weeks later they beat Cincinnati for their first Super Bowl title.',
    imageId: 'us-story-006',
  },
  {
    id: 'qb-04',
    question: 'Johnny Unitas threw a touchdown pass in a record run of consecutive games from 1956 to 1960. How many?',
    options: ['38', '41', '52', '47'],
    answer: 3,
    explanation:
      'The Baltimore Colts star\'s streak stood for 52 years. Drew Brees finally passed it in 2012.',
    imageId: 'us-venue-270',
  },
  {
    id: 'qb-05',
    question: 'Doug Flutie\'s last-second Hail Mary for Boston College in November 1984 beat which defending national champion?',
    options: ['Nebraska', 'Penn State', 'Miami', 'Clemson'],
    answer: 2,
    explanation:
      'Gerard Phelan caught the pass in the end zone at the Orange Bowl for a 47-45 win. Flutie won the Heisman Trophy that season.',
    imageId: 'us-venue-007',
  },
  {
    id: 'qb-06',
    question: 'In the 1967 "Ice Bowl" against Dallas at Lambeau Field, how did Bart Starr score the winning touchdown?',
    options: ['A pass to Boyd Dowler', 'A bootleg around the end', 'A draw play up the middle', 'A quarterback sneak'],
    answer: 3,
    explanation:
      'He went in from the 1-yard line with 16 seconds left. The temperature at kickoff was about 13 degrees below zero Fahrenheit.',
    imageId: 'us-venue-026',
  },
  {
    id: 'qb-07',
    question: 'Cleveland\'s Otto Graham played in a league championship game in each of his 10 pro seasons. How many did he win?',
    options: ['Seven', 'Five', 'Eight', 'Six'],
    answer: 0,
    explanation:
      'He won four titles in the All-America Football Conference and three more after the Browns joined the NFL in 1950. He retired after the 1955 season.',
    imageId: 'us-venue-303',
  },
  {
    id: 'qb-08',
    question: 'The term "Hail Mary" for a desperation pass caught on after Roger Staubach\'s 1975 playoff touchdown to which receiver?',
    options: ['Bob Hayes', 'Drew Pearson', 'Tony Hill', 'Golden Richards'],
    answer: 1,
    explanation:
      'The Cowboys beat the Vikings at Minnesota\'s Metropolitan Stadium. Afterward Staubach said he had closed his eyes and said a Hail Mary.',
    imageId: 'us-story-211',
  },
  {
    id: 'qb-09',
    question: 'Tom Brady, winner of seven Super Bowls, was taken with which overall pick in the 2000 draft?',
    options: ['102nd', '147th', '199th', '233rd'],
    answer: 2,
    explanation:
      'New England chose the Michigan quarterback in the sixth round. He became the starter in 2001 after Drew Bledsoe was injured.',
    imageId: 'us-venue-006',
  },
  {
    id: 'qb-10',
    question: 'In Super Bowl XXII in San Diego, who became the first Black quarterback to start and win a Super Bowl?',
    options: ['Warren Moon', 'Randall Cunningham', 'Doug Williams', 'James Harris'],
    answer: 2,
    explanation:
      'Washington scored 35 points in the second quarter alone and beat Denver 42-10. He threw four touchdown passes in that quarter and was named MVP.',
    imageId: 'us-story-205',
  },
];

export default questions;
