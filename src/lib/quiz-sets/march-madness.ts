import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'madness-01',
    question: 'How many national titles did John Wooden win as UCLA\'s head coach?',
    options: ['7', '8', '10', '12'],
    answer: 2,
    explanation:
      'UCLA won 10 titles in 12 seasons from 1964 to 1975, including seven in a row from 1967 to 1973.',
    imageId: 'us-story-221',
  },
  {
    id: 'madness-02',
    question: 'In the 1966 final at Cole Field House, Texas Western\'s all-Black starting five beat which team?',
    options: ['Kentucky', 'Duke', 'UCLA', 'Kansas'],
    answer: 0,
    explanation:
      'Don Haskins\' Texas Western, now UTEP, beat Adolph Rupp\'s all-white Kentucky 72-65 in College Park, Maryland.',
    imageId: 'us-story-214',
  },
  {
    id: 'madness-03',
    question: 'The 1979 final in Salt Lake City matched Magic Johnson\'s Michigan State against which star\'s Indiana State?',
    options: ['Isiah Thomas', 'Kevin McHale', 'Larry Bird', 'Ralph Sampson'],
    answer: 2,
    explanation:
      'Michigan State won 75-64 and ended Indiana State\'s unbeaten run. The game drew one of the biggest TV audiences in college basketball history.',
    imageId: 'us-story-229',
  },
  {
    id: 'madness-04',
    question: 'Georgetown beat Houston for the 1984 title at Seattle\'s Kingdome. Who was Georgetown\'s star center?',
    options: ['Alonzo Mourning', 'Dikembe Mutombo', 'Hakeem Olajuwon', 'Patrick Ewing'],
    answer: 3,
    explanation:
      'Georgetown won 84-75, and John Thompson became the first Black head coach to win a major college basketball title.',
    imageId: 'us-story-213',
  },
  {
    id: 'madness-05',
    question: 'Which freshman hit the winning jumper for North Carolina in the 1982 final at the Superdome?',
    options: ['James Worthy', 'Michael Jordan', 'Sam Perkins', 'Kenny Smith'],
    answer: 1,
    explanation:
      'The shot beat Georgetown 63-62 and gave Dean Smith his first national title. James Worthy was named Most Outstanding Player.',
    imageId: 'us-venue-240',
  },
  {
    id: 'madness-06',
    question: 'Who hit the buzzer-beating three that won the 2016 final at NRG Stadium?',
    options: ['Kris Jenkins', 'Josh Hart', 'Ryan Arcidiacono', 'Marcus Paige'],
    answer: 0,
    explanation:
      'Arcidiacono passed to Jenkins after Paige\'s double-clutch three had tied the game, and Villanova beat North Carolina 77-74.',
    imageId: 'us-venue-017',
  },
  {
    id: 'madness-07',
    question: 'Butler reached the 2010 final at Lucas Oil Stadium, just miles from campus. Who beat them 61-59?',
    options: ['Michigan State', 'West Virginia', 'Connecticut', 'Duke'],
    answer: 3,
    explanation:
      'Gordon Hayward\'s half-court heave at the buzzer hit the backboard and rim but rolled out. Butler made the final again in 2011 and lost to Connecticut.',
    imageId: 'us-venue-013',
  },
  {
    id: 'madness-08',
    question: 'Bob Knight\'s 1975-76 Indiana team is the last undefeated men\'s champion. What was its record?',
    options: ['30-0', '31-0', '32-0', '34-0'],
    answer: 2,
    explanation:
      'The Hoosiers beat Big Ten rival Michigan 86-68 in the final in Philadelphia, after also going 31-1 the season before.',
    imageId: 'us-venue-242',
  },
  {
    id: 'madness-09',
    question: 'Louisville\'s Freedom Hall hosted the 1967 final, the first of three straight titles for which UCLA center?',
    options: ['Bill Walton', 'Lew Alcindor', 'Bill Russell', 'Elvin Hayes'],
    answer: 1,
    explanation:
      'UCLA beat Dayton 79-64. Alcindor, later Kareem Abdul-Jabbar, was Most Outstanding Player in all three of his varsity seasons.',
    imageId: 'us-story-228',
  },
  {
    id: 'madness-10',
    question: 'At the 1985 Final Four in Rupp Arena, which No. 8 seed upset Georgetown for the title?',
    options: ['St. John\'s', 'Memphis State', 'Michigan', 'Villanova'],
    answer: 3,
    explanation:
      'Villanova made 22 of 28 shots in a 66-64 win, in the first tournament with a 64-team field.',
    imageId: 'us-story-212',
  },
];

export default questions;
