import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'eng-01',
    question: 'The Football Association was founded in 1863 at a meeting in which London pub?',
    options: ['The George Inn', 'Freemasons\' Tavern', 'The Old Bell', 'The Lamb'],
    answer: 1,
    explanation:
      'Representatives of a handful of clubs met in Great Queen Street. Ebenezer Cobb Morley drafted the first Laws of the Game later that year.',
    imageId: '11',
  },
  {
    id: 'eng-02',
    question: 'Which club won the first FA Cup final in 1872, the oldest national football competition?',
    options: ['Royal Engineers', 'Old Etonians', 'Wanderers', 'Blackburn Rovers'],
    answer: 2,
    explanation:
      'Wanderers beat the Royal Engineers 1-0 at the Kennington Oval, a cricket ground. Finals did not move to Wembley until 1923.',
    imageId: 's13',
  },
  {
    id: 'eng-03',
    question: 'Which club beat West Ham in the 1923 "White Horse Final", the first FA Cup final at Wembley?',
    options: ['Newcastle United', 'Aston Villa', 'Huddersfield Town', 'Bolton Wanderers'],
    answer: 3,
    explanation:
      'A huge crowd spilled onto the pitch before kick-off. A policeman on a grey horse named Billie, which looked white in photos, helped push them back.',
    imageId: 'e7',
  },
  {
    id: 'eng-04',
    question: 'Who captained England to victory at the 1966 World Cup?',
    options: ['Bobby Moore', 'Bobby Charlton', 'Jack Charlton', 'Nobby Stiles'],
    answer: 0,
    explanation:
      'Moore received the Jules Rimet Trophy from Queen Elizabeth II at Wembley. Old Trafford was one of the eight grounds that hosted matches.',
    imageId: 'e27',
  },
  {
    id: 'eng-05',
    question: 'Which club won the first Football League title in 1888-89 without losing a game?',
    options: ['Aston Villa', 'Preston North End', 'Everton', 'Blackburn Rovers'],
    answer: 1,
    explanation:
      'Aston Villa director William McGregor had proposed the league. Preston also won the FA Cup without conceding a goal, completing the first Double.',
    imageId: 's18',
  },
  {
    id: 'eng-06',
    question: 'Which club won the first Premier League title in 1992-93?',
    options: ['Aston Villa', 'Blackburn Rovers', 'Arsenal', 'Manchester United'],
    answer: 3,
    explanation:
      'It was their first top-flight title in 26 years. Aston Villa finished runners-up, ten points behind.',
    imageId: '31',
  },
  {
    id: 'eng-07',
    question: 'Arsenal\'s 2003-04 "Invincibles" went the whole league season unbeaten. How many games did they draw?',
    options: ['8', '10', '12', '14'],
    answer: 2,
    explanation:
      'They won 26 of their 38 games. The unbeaten run reached 49 league matches before Manchester United ended it in October 2004.',
    imageId: '22',
  },
  {
    id: 'eng-08',
    question: 'Who managed Leicester City to their shock 2015-16 Premier League title?',
    options: ['Nigel Pearson', 'Claudio Ranieri', 'Brendan Rodgers', 'Craig Shakespeare'],
    answer: 1,
    explanation:
      'Bookmakers had offered 5,000-1 against Leicester before the season. Jamie Vardy set a Premier League record by scoring in 11 games in a row.',
    imageId: 's39',
  },
  {
    id: 'eng-09',
    question: 'Which Manchester United legend gave Old Trafford its nickname, the "Theatre of Dreams"?',
    options: ['George Best', 'Denis Law', 'Bobby Charlton', 'Matt Busby'],
    answer: 2,
    explanation:
      'Old Trafford opened in 1910 and is the largest club ground in England. It was badly bombed in 1941, and United shared Maine Road with Manchester City until 1949.',
    imageId: 'e13',
  },
  {
    id: 'eng-10',
    question: 'Which Liverpool manager put up the "This Is Anfield" sign above the players\' tunnel?',
    options: ['Bob Paisley', 'Kenny Dalglish', 'Joe Fagan', 'Bill Shankly'],
    answer: 3,
    explanation:
      'Shankly said it was there to remind his players who they played for and the opposition who they were up against. Liverpool players still touch it on the way out.',
    imageId: '14',
  },
];

export default questions;
