import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'nick-01',
    question: 'Which hockey star was known simply as "The Great One"?',
    options: ['Mario Lemieux', 'Gordie Howe', 'Wayne Gretzky', 'Bobby Orr'],
    answer: 2,
    explanation:
      'Gretzky retired in 1999 with 2,857 career points, far ahead of anyone else. Gordie Howe, the player whose records he chased, was "Mr. Hockey".',
    imageId: 'us-story-020',
  },
  {
    id: 'nick-02',
    question: 'Which baseball slugger was called "The Bambino" and "The Sultan of Swat"?',
    options: ['Babe Ruth', 'Lou Gehrig', 'Jimmie Foxx', 'Ty Cobb'],
    answer: 0,
    explanation:
      'Ruth began his career as a star pitcher for the Red Sox at Fenway Park. His Yankees teammate Lou Gehrig was "The Iron Horse".',
    imageId: '17',
  },
  {
    id: 'nick-03',
    question: 'Which quarterback was nicknamed "Broadway Joe"?',
    options: ['Joe Montana', 'Joe Namath', 'Joe Theismann', 'Joe Kapp'],
    answer: 1,
    explanation:
      'Namath played his home games for the New York Jets at Shea Stadium. Joe Montana, by contrast, was known as "Joe Cool".',
    imageId: 'us-story-008',
  },
  {
    id: 'nick-04',
    question: 'Which golfer was known as "The Golden Bear"?',
    options: ['Arnold Palmer', 'Gary Player', 'Tom Watson', 'Jack Nicklaus'],
    answer: 3,
    explanation:
      'Nicklaus won a record six Masters, the last in 1986 at the age of 46. Gary Player, dressed in black, was "The Black Knight".',
    imageId: 'us-venue-125',
  },
  {
    id: 'nick-05',
    question: 'Which team\'s defensive line of the late 1960s and 1970s was called the "Purple People Eaters"?',
    options: ['Los Angeles Rams', 'Minnesota Vikings', 'Dallas Cowboys', 'Baltimore Colts'],
    answer: 1,
    explanation:
      'Alan Page, Carl Eller, Jim Marshall and Gary Larsen anchored it. Page was named league MVP in 1971, the first defensive player to win the award.',
    imageId: 'us-story-211',
  },
  {
    id: 'nick-06',
    question: 'Which company launched the "Air Jordan" basketball shoe in 1985?',
    options: ['Adidas', 'Converse', 'Nike', 'Reebok'],
    answer: 2,
    explanation:
      'The line was named for Michael Jordan, also known as "His Airness". It grew into its own Jordan Brand within the company in 1997.',
    imageId: 'us-venue-060',
  },
  {
    id: 'nick-07',
    question: 'Which 1985 Chicago Bears defensive tackle was nicknamed "The Refrigerator"?',
    options: ['Dan Hampton', 'Richard Dent', 'Steve McMichael', 'William Perry'],
    answer: 3,
    explanation:
      'The coaches also used him as a running back near the goal line. He scored a one-yard touchdown in the Bears\' Super Bowl XX win over New England.',
    imageId: 'us-venue-019',
  },
  {
    id: 'nick-08',
    question: 'Which center fielder was known as "The Say Hey Kid"?',
    options: ['Willie Mays', 'Mickey Mantle', 'Duke Snider', 'Willie McCovey'],
    answer: 0,
    explanation:
      'Mays made "The Catch", a running over-the-shoulder grab off Vic Wertz, at the Polo Grounds in the 1954 World Series.',
    imageId: 'us-venue-134',
  },
  {
    id: 'nick-09',
    question: 'Which heavyweight champion was nicknamed "The Brown Bomber"?',
    options: ['Jack Johnson', 'Joe Louis', 'Jack Dempsey', 'Joe Frazier'],
    answer: 1,
    explanation:
      'Louis won the title at Comiskey Park in 1937 and held it for almost 12 years. Jack Dempsey was "The Manassa Mauler" and Joe Frazier was "Smokin\' Joe".',
    imageId: 'us-story-201',
  },
  {
    id: 'nick-10',
    question: 'Which Yankees slugger earned the nickname "Mr. October" for his postseason heroics?',
    options: ['Thurman Munson', 'Reggie Jackson', 'Graig Nettles', 'Chris Chambliss'],
    answer: 1,
    explanation:
      'He hit three home runs in Game 6 of the 1977 World Series at Yankee Stadium to clinch the title against the Dodgers.',
    imageId: '12',
  },
];

export default questions;
