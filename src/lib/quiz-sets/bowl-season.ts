import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'bowls-01',
    question: 'In the first Rose Bowl Game, on New Year\'s Day 1902, Michigan crushed which team 49-0?',
    options: ['California', 'Stanford', 'USC', 'Washington'],
    answer: 1,
    explanation:
      'The beaten side gave up in the third quarter. The rout was so one-sided that Pasadena replaced football with chariot races until 1916.',
    imageId: '27',
  },
  {
    id: 'bowls-02',
    question: 'In the 1929 Rose Bowl, California center Roy Riegels became famous for what?',
    options: ['Kicking the winning field goal', 'Running the wrong way after a fumble', 'Playing the whole game with a broken leg', 'Scoring four touchdowns'],
    answer: 1,
    explanation:
      'Teammate Benny Lom stopped him near Cal\'s own goal line. A blocked punt for a safety soon followed, and Georgia Tech won 8-7.',
    imageId: '32',
  },
  {
    id: 'bowls-03',
    question: 'Since the 1947 game, the Rose Bowl has traditionally matched the Big Ten champion against the champion of which conference?',
    options: ['SEC', 'Big 12', 'ACC', 'Pac-12'],
    answer: 3,
    explanation:
      'The deal began with the Pacific Coast Conference, the forerunner of the Pac-12. Illinois beat UCLA 45-14 in the first game under it.',
    imageId: 'us-venue-318',
  },
  {
    id: 'bowls-04',
    question: 'On New Year\'s Eve 1973 in the Sugar Bowl, Notre Dame won the national title by beating which team 24-23?',
    options: ['Alabama', 'Texas', 'Ohio State', 'Oklahoma'],
    answer: 0,
    explanation:
      'Ara Parseghian\'s team sealed it when Tom Clements completed a third-down pass from deep in his own territory. The game was played at Tulane Stadium in New Orleans.',
    imageId: 'us-story-207',
  },
  {
    id: 'bowls-05',
    question: 'Which Notre Dame quarterback, fed chicken soup at halftime to fight off the cold, led a comeback in the icy 1979 Cotton Bowl?',
    options: ['Joe Theismann', 'Tom Clements', 'Rusty Lisch', 'Joe Montana'],
    answer: 3,
    explanation:
      'The Irish trailed Houston 34-12 in the fourth quarter. He threw the winning touchdown pass on the final play for a 35-34 win.',
    imageId: 'us-athlete-110',
  },
  {
    id: 'bowls-06',
    question: 'In the January 1984 Orange Bowl, Nebraska lost 31-30 to Miami after what decision by coach Tom Osborne?',
    options: ['Punting on fourth down', 'Going for two instead of kicking for a tie', 'Kneeling out the clock', 'Trying a 60-yard field goal'],
    answer: 1,
    explanation:
      'Turner Gill\'s two-point pass was knocked away in the final minute. A tie would likely have made Nebraska national champion; instead Miami won its first title.',
    imageId: 'us-venue-007',
  },
  {
    id: 'bowls-07',
    question: 'The January 1987 Fiesta Bowl in Tempe, a No. 1 vs. No. 2 showdown, saw Penn State upset which team?',
    options: ['Oklahoma', 'Nebraska', 'Miami', 'Florida State'],
    answer: 2,
    explanation:
      'Penn State won 14-10 at Sun Devil Stadium. Its defense intercepted Heisman winner Vinny Testaverde five times.',
    imageId: 'us-athlete-111',
  },
  {
    id: 'bowls-08',
    question: 'Which trick play won Boise State the January 2007 Fiesta Bowl against Oklahoma in overtime?',
    options: ['Statue of Liberty', 'Fumblerooski', 'Hook and lateral', 'Flea flicker'],
    answer: 0,
    explanation:
      'Ian Johnson ran in the winning two-point conversion for a 43-42 victory. Moments later he proposed to his girlfriend on the field.',
    imageId: 'us-venue-020',
  },
  {
    id: 'bowls-09',
    question: 'Penn State won Joe Paterno\'s first national title by beating which Herschel Walker-led team in the January 1983 Sugar Bowl?',
    options: ['Alabama', 'Nebraska', 'Pittsburgh', 'Georgia'],
    answer: 3,
    explanation:
      'Penn State won 27-23 at the Louisiana Superdome. Walker had won the Heisman Trophy that season and left early for the USFL.',
    imageId: 'us-venue-240',
  },
  {
    id: 'bowls-10',
    question: 'Who scored the late touchdown run that won the January 2006 Rose Bowl and the national title for Texas over USC?',
    options: ['Reggie Bush', 'Vince Young', 'Jamaal Charles', 'Matt Leinart'],
    answer: 1,
    explanation:
      'He ran in from 8 yards on fourth down with 19 seconds left for a 41-38 win. The loss ended USC\'s 34-game winning streak.',
    imageId: 'us-venue-101',
  },
];

export default questions;
