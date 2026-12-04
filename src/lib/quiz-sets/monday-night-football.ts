import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'mnf-01',
    question: 'The first Monday Night Football game, in September 1970, was won by the Cleveland Browns. Which visiting team did they beat?',
    options: ['Baltimore Colts', 'New York Jets', 'Pittsburgh Steelers', 'Kansas City Chiefs'],
    answer: 1,
    explanation:
      'The Browns won 31-21 at Cleveland Municipal Stadium against Joe Namath\'s team. Commissioner Pete Rozelle had sold the prime-time idea to ABC.',
    imageId: 'us-venue-303',
  },
  {
    id: 'mnf-02',
    question: 'Who called play-by-play in Monday Night Football\'s first season, before Frank Gifford took over in 1971?',
    options: ['Curt Gowdy', 'Chris Schenkel', 'Jim McKay', 'Keith Jackson'],
    answer: 3,
    explanation:
      'He went on to become the best-known voice of college football, famous for calling the Rose Bowl "the Granddaddy of Them All".',
    imageId: '32',
  },
  {
    id: 'mnf-03',
    question: 'Which Monday night commentator liked to sing "Turn out the lights, the party\'s over" once a game was decided?',
    options: ['Don Meredith', 'Howard Cosell', 'Frank Gifford', 'Fran Tarkenton'],
    answer: 0,
    explanation:
      'The former Dallas Cowboys quarterback borrowed the line from a Willie Nelson song. His folksy style played off Howard Cosell\'s pompous one.',
    imageId: 'us-athlete-110',
  },
  {
    id: 'mnf-04',
    question: 'On December 8, 1980, Howard Cosell broke the news of whose death during a Monday night game?',
    options: ['Elvis Presley', 'John Belushi', 'John Lennon', 'Bing Crosby'],
    answer: 2,
    explanation:
      'The former Beatle had been shot outside his New York apartment building. Cosell told viewers late in a tied game between the Patriots and Dolphins in Miami.',
    imageId: 'us-venue-006',
  },
  {
    id: 'mnf-05',
    question: 'On a Monday night in 1987, Raiders rookie Bo Jackson famously ran over which Seattle linebacker at the goal line?',
    options: ['Fredd Young', 'Rufus Porter', 'Dave Wyman', 'Brian Bosworth'],
    answer: 3,
    explanation:
      'It was Jackson\'s 25th birthday, and he ran for 221 yards in the Kingdome. One 91-yard touchdown run carried him straight into the tunnel.',
    imageId: 'us-story-213',
  },
  {
    id: 'mnf-06',
    question: 'In the "Monday Night Miracle" of October 2000, the Jets trailed Miami by what score going into the fourth quarter?',
    options: ['27-10', '30-7', '24-3', '31-10'],
    answer: 1,
    explanation:
      'Vinny Testaverde threw five touchdown passes, the tying one to offensive tackle Jumbo Elliott, and the Jets won 40-37 in overtime at the Meadowlands.',
    imageId: 'us-venue-411',
  },
  {
    id: 'mnf-07',
    question: 'Which quarterback\'s career ended when Lawrence Taylor broke his leg on Monday Night Football in November 1985?',
    options: ['Phil Simms', 'Joe Theismann', 'Danny White', 'Ron Jaworski'],
    answer: 1,
    explanation:
      'The compound fracture happened at RFK Stadium in Washington. Backup Jay Schroeder came in and led a 23-21 win over the Giants.',
    imageId: 'us-venue-412',
  },
  {
    id: 'mnf-08',
    question: 'After 36 seasons on ABC, Monday Night Football moved to which network in 2006?',
    options: ['NBC', 'CBS', 'ESPN', 'Fox'],
    answer: 2,
    explanation:
      'NBC took over the Sunday night package at the same time. Early in that first season on cable came the Saints\' emotional return to the Superdome after Hurricane Katrina.',
    imageId: 'us-venue-240',
  },
  {
    id: 'mnf-09',
    question: 'Which country singer\'s "Are You Ready for Some Football?" opened Monday night broadcasts for years starting in 1989?',
    options: ['Garth Brooks', 'Hank Williams Jr.', 'Kenny Chesney', 'Willie Nelson'],
    answer: 1,
    explanation:
      'He reworked his own hit "All My Rowdy Friends Are Coming Over Tonight" into the opening theme.',
    imageId: 'us-venue-024',
  },
  {
    id: 'mnf-10',
    question: 'On a Monday night in December 1985, which team handed the 12-0 Chicago Bears their only loss of the season?',
    options: ['Miami Dolphins', 'Dallas Cowboys', 'New York Giants', 'Los Angeles Rams'],
    answer: 0,
    explanation:
      'The 38-24 win in Miami kept the 1972 Dolphins the only team to finish a season unbeaten and untied. Chicago went on to win Super Bowl XX.',
    imageId: 'us-venue-007',
  },
];

export default questions;
