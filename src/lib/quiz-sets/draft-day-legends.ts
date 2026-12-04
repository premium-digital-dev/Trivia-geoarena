import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'draft-01',
    question: 'Jay Berwanger was the first player chosen in the first pro football draft, in 1936. Which team picked him?',
    options: ['Chicago Bears', 'Philadelphia Eagles', 'Green Bay Packers', 'New York Giants'],
    answer: 1,
    explanation:
      'The team traded his rights to the Bears, but Berwanger never played pro football and chose a business career instead.',
    imageId: 'us-venue-027',
  },
  {
    id: 'draft-02',
    question: 'John Elway refused to play for the team that drafted him first overall in 1983. Which team was it?',
    options: ['Houston Oilers', 'New England Patriots', 'Baltimore Colts', 'Tampa Bay Buccaneers'],
    answer: 2,
    explanation:
      'He threatened to play baseball for the Yankees instead, and within a week he was traded to Denver.',
    imageId: 'us-venue-023',
  },
  {
    id: 'draft-03',
    question: 'Dan Marino was the last of six quarterbacks taken in the first round of the 1983 draft. Which pick was he?',
    options: ['21st', '24th', '29th', '27th'],
    answer: 3,
    explanation:
      'The other five were John Elway, Todd Blackledge, Jim Kelly, Tony Eason and Ken O\'Brien.',
    imageId: 'us-venue-007',
  },
  {
    id: 'draft-04',
    question: 'In 1998 the Colts took Peyton Manning first overall. Which team took Ryan Leaf second?',
    options: ['San Diego Chargers', 'Arizona Cardinals', 'Oakland Raiders', 'Chicago Bears'],
    answer: 0,
    explanation:
      'The team had traded up with Arizona to get him. Manning went on to win five MVP awards, while Leaf was out of the league by 2002.',
    imageId: 'us-story-205',
  },
  {
    id: 'draft-05',
    question: 'How many quarterbacks were chosen before Tom Brady in the 2000 draft?',
    options: ['4', '5', '6', '7'],
    answer: 2,
    explanation:
      'Chad Pennington went first, followed by Giovanni Carmazzi, Chris Redman, Tee Martin, Marc Bulger and Spergon Wynn.',
    imageId: 'us-venue-006',
  },
  {
    id: 'draft-06',
    question: 'What nickname is given to the very last player chosen in the pro football draft?',
    options: ['Mr. Last Call', 'Mr. Irrelevant', 'The Caboose', 'Mr. Afterthought'],
    answer: 1,
    explanation:
      'Former player Paul Salata started the tradition in 1976. Brock Purdy, the last pick in 2022, went on to become the 49ers\' starting quarterback.',
    imageId: 'us-venue-012',
  },
  {
    id: 'draft-07',
    question: 'Bo Jackson refused to sign with the team that made him the first pick of the 1986 draft. Which team was it?',
    options: ['Los Angeles Raiders', 'Atlanta Falcons', 'Detroit Lions', 'Tampa Bay Buccaneers'],
    answer: 3,
    explanation:
      'He signed with baseball\'s Kansas City Royals instead, and the Raiders took him in the seventh round a year later.',
    imageId: 'us-story-018',
  },
  {
    id: 'draft-08',
    question: 'Eli Manning was drafted first overall in 2004, then traded to the Giants. Which quarterback went the other way to San Diego?',
    options: ['Ben Roethlisberger', 'J.P. Losman', 'Philip Rivers', 'Matt Schaub'],
    answer: 2,
    explanation:
      'The Giants had taken him fourth overall and swapped him plus extra picks for Manning, who went on to win two Super Bowls.',
    imageId: 'us-venue-015',
  },
  {
    id: 'draft-09',
    question: 'In 2015 the draft left New York for the first time in 50 years. Which city hosted it?',
    options: ['Chicago', 'Philadelphia', 'Dallas', 'Nashville'],
    answer: 0,
    explanation:
      'Picks were announced at the Auditorium Theatre while fans filled a "Draft Town" in Grant Park, and the city hosted again in 2016.',
    imageId: 'us-story-216',
  },
  {
    id: 'draft-10',
    question: 'In 1981 the Giants took Lawrence Taylor second overall. Which Heisman-winning running back did New Orleans take first?',
    options: ['Billy Sims', 'George Rogers', 'Herschel Walker', 'Earl Campbell'],
    answer: 1,
    explanation:
      'The 1980 Heisman winner from South Carolina led the league with 1,674 rushing yards as a rookie.',
    imageId: 'us-venue-240',
  },
];

export default questions;
