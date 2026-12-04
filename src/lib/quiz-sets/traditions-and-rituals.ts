import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'ritual-01',
    question: 'What does the winner of the Indianapolis 500 traditionally drink in Victory Lane?',
    options: ['Champagne', 'Milk', 'Lemonade', 'Sweet tea'],
    answer: 1,
    explanation:
      'Louis Meyer asked for buttermilk after his 1936 win, and a dairy company soon turned it into a tradition. Drivers are even asked in advance which kind of milk they want.',
    imageId: 'us-venue-109',
  },
  {
    id: 'ritual-02',
    question: 'The Preakness winner at Pimlico is draped in a blanket of which flowers?',
    options: ['Roses', 'Carnations', 'Black-eyed Susans', 'Lilies'],
    answer: 2,
    explanation:
      'Black-eyed Susans are Maryland\'s state flower. The Kentucky Derby winner gets roses and the Belmont winner gets white carnations.',
    imageId: 'us-venue-122',
  },
  {
    id: 'ritual-03',
    question: 'Between the third and fourth quarters at Camp Randall Stadium, Wisconsin fans jump to which song?',
    options: ['Sweet Caroline', 'Seven Nation Army', 'Rock and Roll Part 2', 'Jump Around'],
    answer: 3,
    explanation:
      'The House of Pain song has been played there since 1998. The whole stadium bounces so hard that the press box shakes.',
    imageId: 'us-venue-318',
  },
  {
    id: 'ritual-04',
    question: 'Tennessee fans who arrive at Neyland Stadium by boat, the "Vol Navy", sail on which river?',
    options: ['The Tennessee River', 'The Cumberland River', 'The Mississippi River', 'The Ohio River'],
    answer: 0,
    explanation:
      'The stadium sits on the bank of the Tennessee River in Knoxville, and hundreds of boats tie up there on game days.',
    imageId: 'us-venue-100',
  },
  {
    id: 'ritual-05',
    question: 'Texas A&M students stand for the whole game at Kyle Field. What do they call themselves?',
    options: ['The Sixth Man', 'The 12th Man', 'The Corps of Fans', 'The Maroon Wall'],
    answer: 1,
    explanation:
      'In 1922 a student named E. King Gill was called down from the stands to suit up in case he was needed. The students have stood ready ever since.',
    imageId: 'us-venue-106',
  },
  {
    id: 'ritual-06',
    question: 'After scoring a touchdown at Lambeau Field, Packers players famously jump into what?',
    options: ['A snowbank', 'A Gatorade bucket', 'The stands', 'The end-zone tunnel'],
    answer: 2,
    explanation:
      'LeRoy Butler started the Lambeau Leap in 1993. Fans in the first row catch the player and pull him in for a hug.',
    imageId: 'us-venue-026',
  },
  {
    id: 'ritual-07',
    question: 'Home runs that land in the water beyond Oracle Park\'s right field are called what?',
    options: ['Bay bombs', 'Cove shots', 'Wet ones', 'Splash hits'],
    answer: 3,
    explanation:
      'Fans wait in kayaks in McCovey Cove to fish the balls out. Barry Bonds hit more splash hits than any other player.',
    imageId: 'us-venue-039',
  },
  {
    id: 'ritual-08',
    question: 'A single row of purple seats in the upper deck at Coors Field marks what?',
    options: ['One mile above sea level', 'The longest home run there', 'Retired numbers', 'The original fence line'],
    answer: 0,
    explanation:
      'The 20th row of the upper deck sits 5,280 feet above sea level. The thin air helps fly balls carry, which is why the park has a humidor for its baseballs.',
    imageId: 'us-story-217',
  },
  {
    id: 'ritual-09',
    question: 'What is the nickname of the mural that looks over the north end zone at Notre Dame Stadium?',
    options: ['The Golden Dome', 'Touchdown Jesus', 'The Fighting Irish', 'Play Like a Champion'],
    answer: 1,
    explanation:
      'The Word of Life mural on the Hesburgh Library shows Christ with raised arms, which from the stands look like a referee signalling a touchdown.',
    imageId: 'us-venue-104',
  },
  {
    id: 'ritual-10',
    question: 'Clemson players rub Howard\'s Rock and run down a hill before home games. What is their stadium\'s nickname?',
    options: ['The Swamp', 'The Big House', 'The Horseshoe', 'Death Valley'],
    answer: 3,
    explanation:
      'Brent Musburger called the run down the hill "the most exciting 25 seconds in college football". LSU\'s Tiger Stadium shares the Death Valley nickname.',
    imageId: 'us-venue-096',
  },
];

export default questions;
