import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'record-01',
    question: 'At Camden Yards in 1995, Cal Ripken Jr. broke whose record for consecutive games played?',
    options: ['Ty Cobb', 'Babe Ruth', 'Lou Gehrig', 'Joe DiMaggio'],
    answer: 2,
    explanation:
      'Ripken played his 2,131st straight game on September 6, 1995, passing Gehrig\'s mark of 2,130 that had stood since 1939. He kept the streak going until 1998.',
    imageId: 'us-venue-048',
  },
  {
    id: 'record-02',
    question: 'Secretariat won the 1973 Belmont Stakes, and with it the Triple Crown, by how many lengths?',
    options: ['8', '15', '22', '31'],
    answer: 3,
    explanation:
      'His time of 2:24 for a mile and a half is still the Belmont record. The margin was so large that the TV camera could barely fit the rest of the field in the shot.',
    imageId: 'us-venue-121',
  },
  {
    id: 'record-03',
    question: 'Tiger Woods won the 1997 Masters at Augusta National by a record margin. How many strokes?',
    options: ['12', '6', '9', '15'],
    answer: 0,
    explanation:
      'At 21 he became the youngest Masters champion and the first player of color to win it, finishing 18 under par.',
    imageId: 'us-venue-125',
  },
  {
    id: 'record-04',
    question: 'Who holds the record for most Daytona 500 wins, with seven?',
    options: ['Dale Earnhardt', 'Richard Petty', 'Jeff Gordon', 'Cale Yarborough'],
    answer: 1,
    explanation:
      'Petty won his first Daytona 500 in 1964 and his seventh in 1981. Dale Earnhardt, by contrast, needed 20 tries to win it once, in 1998.',
    imageId: 'us-venue-110',
  },
  {
    id: 'record-05',
    question: 'Bill Elliott\'s 1987 qualifying lap at Talladega is still the fastest in NASCAR history. Roughly how fast was it?',
    options: ['187 mph', '199 mph', '212 mph', '231 mph'],
    answer: 2,
    explanation:
      'Elliott averaged 212.809 mph. After a crash at Talladega a few days later, NASCAR brought in restrictor plates to slow cars down at its biggest tracks.',
    imageId: 'us-athlete-117',
  },
  {
    id: 'record-06',
    question: 'John Wooden\'s UCLA teams, who played at Pauley Pavilion, won how many NCAA titles?',
    options: ['6', '8', '12', '10'],
    answer: 3,
    explanation:
      'UCLA won ten titles in twelve seasons from 1964 to 1975, seven of them in a row. The court at Pauley Pavilion is named after Wooden and his wife, Nell.',
    imageId: 'us-story-221',
  },
  {
    id: 'record-07',
    question: 'Mike Krzyzewski coached Duke at Cameron Indoor Stadium for 42 seasons. How many national titles did he win?',
    options: ['3', '5', '4', '7'],
    answer: 1,
    explanation:
      'Coach K won in 1991, 1992, 2001, 2010 and 2015 and retired in 2022 with 1,202 wins, the most in men\'s college basketball.',
    imageId: 'us-athlete-114',
  },
  {
    id: 'record-08',
    question: 'At Riverfront Stadium in 1985, Pete Rose passed Ty Cobb to set which record?',
    options: ['Most career hits', 'Most games played', 'Most stolen bases', 'Most doubles'],
    answer: 0,
    explanation:
      'Hit number 4,192 came on September 11, 1985, in front of his hometown fans in Cincinnati. Rose finished his career with 4,256.',
    imageId: 'us-venue-406',
  },
  {
    id: 'record-09',
    question: 'Arrowhead Stadium in Kansas City set a Guinness world record in 2014 for what?',
    options: ['The longest tailgate', 'The loudest crowd roar at a stadium', 'The coldest home game', 'The most fans in face paint'],
    answer: 1,
    explanation:
      'Chiefs fans hit 142.2 decibels during a Monday night game against the Patriots, taking the record back from Seattle.',
    imageId: 'us-venue-021',
  },
  {
    id: 'record-10',
    question: 'Who received the most votes in the first Baseball Hall of Fame election in 1936?',
    options: ['Babe Ruth', 'Honus Wagner', 'Walter Johnson', 'Ty Cobb'],
    answer: 3,
    explanation:
      'Cobb was named on 222 of 226 ballots, seven more than Babe Ruth and Honus Wagner. The museum in Cooperstown opened three years later.',
    imageId: 'us-story-237',
  },
];

export default questions;
