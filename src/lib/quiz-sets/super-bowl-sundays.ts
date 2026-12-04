import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'bowl-01',
    question: 'Tulane Stadium in New Orleans hosted Super Bowl IV in January 1970. Which Kansas City quarterback was named MVP?',
    options: ['Joe Kapp', 'Bart Starr', 'Len Dawson', 'Daryle Lamonica'],
    answer: 2,
    explanation:
      'The Chiefs beat the Vikings 23-7 in the last game before the AFL-NFL merger, and Dawson hit Otis Taylor for a 46-yard touchdown.',
    imageId: 'us-story-207',
  },
  {
    id: 'bowl-02',
    question: 'Super Bowl XVI at the Pontiac Silverdome in 1982 brought which team its first title?',
    options: ['San Francisco 49ers', 'Cincinnati Bengals', 'Dallas Cowboys', 'Oakland Raiders'],
    answer: 0,
    explanation:
      'The 49ers beat the Bengals 26-21 in the first Super Bowl held in a cold-weather northern city, safe under the dome, and Joe Montana was MVP.',
    imageId: 'us-athlete-101',
  },
  {
    id: 'bowl-03',
    question: 'Super Bowl XIX at Stanford Stadium turned out to be the only Super Bowl appearance for which quarterback?',
    options: ['Jim Kelly', 'Dan Fouts', 'Warren Moon', 'Dan Marino'],
    answer: 3,
    explanation:
      'Marino had just thrown for a record 5,084 yards in 1984, but Joe Montana\'s 49ers beat his Dolphins 38-16 and he never made it back.',
    imageId: 'us-athlete-106',
  },
  {
    id: 'bowl-04',
    question: 'The Rose Bowl has hosted five Super Bowls. Which team lost Super Bowl XXVII there 52-17 to the Cowboys?',
    options: ['Denver Broncos', 'Buffalo Bills', 'Miami Dolphins', 'Minnesota Vikings'],
    answer: 1,
    explanation:
      'It was the third of the Bills\' four straight Super Bowl defeats, and Troy Aikman was named MVP in January 1993.',
    imageId: '32',
  },
  {
    id: 'bowl-05',
    question: 'What halted Super Bowl XLVII in New Orleans for about half an hour in February 2013?',
    options: ['A thunderstorm', 'A power outage', 'A fire alarm', 'A fan on the field'],
    answer: 1,
    explanation:
      'Half the lights went out early in the third quarter. The Ravens held on to beat the 49ers 34-31 in the game between coaching brothers John and Jim Harbaugh.',
    imageId: 'us-venue-240',
  },
  {
    id: 'bowl-06',
    question: 'Super Bowl XLI in Miami was the first Super Bowl played in rain. Which quarterback was named MVP?',
    options: ['Peyton Manning', 'Rex Grossman', 'Marvin Harrison', 'Dominic Rhodes'],
    answer: 0,
    explanation:
      'The Colts beat the Bears 29-17 in February 2007, and Tony Dungy became the first Black head coach to win a Super Bowl.',
    imageId: 'us-venue-007',
  },
  {
    id: 'bowl-07',
    question: 'At Super Bowl LI in Houston, the Patriots came back from what deficit to beat the Falcons?',
    options: ['24-3', '21-0', '28-3', '31-10'],
    answer: 2,
    explanation:
      'New England scored 31 straight points and won 34-28 in the first Super Bowl to go to overtime, with Tom Brady named MVP.',
    imageId: 'us-venue-017',
  },
  {
    id: 'bowl-08',
    question: 'Super Bowl LIII in Atlanta is the lowest-scoring Super Bowl ever. What was the final score?',
    options: ['14-7', '16-6', '10-3', '13-3'],
    answer: 3,
    explanation:
      'The Patriots beat the Rams for a sixth title, and Julian Edelman was MVP. The 16 total points broke the low mark of 21 from Super Bowl VII.',
    imageId: 'us-venue-014',
  },
  {
    id: 'bowl-09',
    question: 'Which Seattle linebacker was named MVP of Super Bowl XLVIII at MetLife Stadium?',
    options: ['Malcolm Smith', 'Richard Sherman', 'Kam Chancellor', 'Bobby Wagner'],
    answer: 0,
    explanation:
      'Smith returned an interception 69 yards for a touchdown as the Seahawks crushed the Broncos 43-8 in the first outdoor Super Bowl in a cold-weather region.',
    imageId: 'us-venue-015',
  },
  {
    id: 'bowl-10',
    question: 'Whose tiptoe catch in the corner of the end zone won Super Bowl XLIII at Raymond James Stadium?',
    options: ['Hines Ward', 'Santonio Holmes', 'Larry Fitzgerald', 'Plaxico Burress'],
    answer: 1,
    explanation:
      'Holmes caught Ben Roethlisberger\'s 6-yard pass with 35 seconds left, giving the Steelers a 27-23 win over the Cardinals and a record sixth title.',
    imageId: 'us-story-018',
  },
];

export default questions;
