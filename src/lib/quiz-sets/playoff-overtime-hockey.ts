import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'ot-01',
    question: 'Which St. Louis goalie did Bobby Orr beat with his famous 1970 "flying goal" in overtime?',
    options: ['Jacques Plante', 'Glenn Hall', 'Ernie Wakely', 'Tony Esposito'],
    answer: 1,
    explanation:
      'Derek Sanderson set up the goal 40 seconds into overtime, and Noel Picard tripped Orr as he shot, sending him flying across the crease.',
    imageId: 'us-venue-059',
  },
  {
    id: 'ot-02',
    question: 'Every game of the 1951 Final between Toronto and Montreal went to overtime. How many games was that?',
    options: ['Four', 'Six', 'Seven', 'Five'],
    answer: 3,
    explanation:
      'It is the only Final in which every game needed overtime. Bill Barilko scored the Cup winner for Toronto in the last of them.',
    imageId: 'e29',
  },
  {
    id: 'ot-03',
    question: 'In the 1950 Final, who scored in double overtime of Game 7 to win the Cup for Detroit against the Rangers?',
    options: ['Pete Babando', 'Ted Lindsay', 'Sid Abel', 'Gordie Howe'],
    answer: 0,
    explanation:
      'It was the first Game 7 of a Final settled in overtime. The Rangers had played their "home" games in Toronto because the circus had booked Madison Square Garden.',
    imageId: 'us-venue-069',
  },
  {
    id: 'ot-04',
    question: 'Who scored in overtime of Game 6 in 1980 to give the New York Islanders their first Stanley Cup?',
    options: ['Mike Bossy', 'Bryan Trottier', 'Bob Nystrom', 'John Tonelli'],
    answer: 2,
    explanation:
      'He deflected a pass from John Tonelli past Philadelphia\'s Pete Peeters. It was the first of four straight titles for the Islanders.',
    imageId: 'us-venue-089',
  },
  {
    id: 'ot-05',
    question: 'Pat LaFontaine\'s "Easter Epic" goal ended Game 7 against Washington in 1987 in which overtime period?',
    options: ['Second', 'Third', 'Fifth', 'Fourth'],
    answer: 3,
    explanation:
      'It came close to 2 a.m. on Easter Sunday in Landover, Maryland. The Islanders had trailed the series three games to one.',
    imageId: 'us-venue-070',
  },
  {
    id: 'ot-06',
    question: 'On their way to the 1993 Cup, the Montreal Canadiens set a record by winning how many overtime games in a row?',
    options: ['6', '8', '10', '12'],
    answer: 2,
    explanation:
      'Patrick Roy was in goal for all of them. Three came in the Final against Wayne Gretzky\'s Los Angeles Kings.',
    imageId: 'us-story-020',
  },
  {
    id: 'ot-07',
    question: 'Who scored in double overtime of Game 7 of the 1994 conference final to send the Rangers past New Jersey?',
    options: ['Stephane Matteau', 'Adam Graves', 'Brian Leetch', 'Mark Messier'],
    answer: 0,
    explanation:
      'He wrapped the puck around the net past Martin Brodeur. Radio announcer Howie Rose shouted his name three times.',
    imageId: 'us-venue-057',
  },
  {
    id: 'ot-08',
    question: 'Uwe Krupp\'s goal in the third overtime of Game 4 in 1996 completed Colorado\'s sweep of which team?',
    options: ['Detroit Red Wings', 'Florida Panthers', 'Philadelphia Flyers', 'New Jersey Devils'],
    answer: 1,
    explanation:
      'The 1-0 win came in the Avalanche\'s first season after moving from Quebec City, and it gave the franchise its first Cup.',
    imageId: 'us-venue-065',
  },
  {
    id: 'ot-09',
    question: 'Brett Hull scored the 1999 Cup winner in triple overtime with his skate in the crease. Which goalie did he beat?',
    options: ['Ed Belfour', 'Martin Biron', 'Dominik Hasek', 'Grant Fuhr'],
    answer: 2,
    explanation:
      'Dallas won Game 6 in Buffalo 2-1. The league said Hull had control of the puck, so the crease rule did not apply, and the rule was dropped that summer.',
    imageId: 'us-venue-063',
  },
  {
    id: 'ot-10',
    question: 'Few people saw Patrick Kane\'s 2010 Cup winner in Philadelphia go in. Why?',
    options: ['The puck went in off a skate in a crowd', 'The puck stuck under the padding inside the net', 'The lights went out', 'The goal camera was broken'],
    answer: 1,
    explanation:
      'Kane raced off celebrating while most players looked around for the puck. The goal gave Chicago its first Cup since 1961.',
    imageId: 'us-venue-082',
  },
];

export default questions;
