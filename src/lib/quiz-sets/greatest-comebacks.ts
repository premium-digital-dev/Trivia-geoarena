import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'comeback-01',
    question: 'Who scored the first overtime touchdown in Super Bowl history to complete New England\'s comeback against Atlanta in Super Bowl LI?',
    options: ['Julian Edelman', 'James White', 'Danny Amendola', 'LeGarrette Blount'],
    answer: 1,
    explanation:
      'White\'s two-yard run sealed a 34-28 win in Houston. The Patriots had trailed 28-3 late in the third quarter.',
    imageId: 'us-venue-017',
  },
  {
    id: 'comeback-02',
    question: 'Whose ninth-inning stolen base in Game 4 sparked Boston\'s 2004 comeback against the Yankees?',
    options: ['Johnny Damon', 'Kevin Millar', 'Dave Roberts', 'Bill Mueller'],
    answer: 2,
    explanation:
      'Pinch-runner Roberts stole second off Mariano Rivera and scored on Bill Mueller\'s single. David Ortiz won the game with a home run in the 12th.',
    imageId: '17',
  },
  {
    id: 'comeback-03',
    question: 'In January 1993, backup quarterback Frank Reich led Buffalo back from 32 points down to beat which team?',
    options: ['Miami Dolphins', 'Pittsburgh Steelers', 'Kansas City Chiefs', 'Houston Oilers'],
    answer: 3,
    explanation:
      'The Bills trailed 35-3 early in the third quarter and won 41-38 in overtime. Reich had also led Maryland back from 31-0 down against Miami in 1984.',
    imageId: 'us-venue-009',
  },
  {
    id: 'comeback-04',
    question: 'Europe trailed 10-6 going into the final day of the 2012 Ryder Cup at Medinah and still won. Who was their captain?',
    options: ['Jose Maria Olazabal', 'Colin Montgomerie', 'Darren Clarke', 'Paul McGinley'],
    answer: 0,
    explanation:
      'Martin Kaymer holed the putt that made sure Europe kept the Cup. Olazabal dedicated the win to his late friend Seve Ballesteros.',
    imageId: 'us-venue-128',
  },
  {
    id: 'comeback-05',
    question: 'At Brookline in 1999, the U.S. overturned a 10-6 Ryder Cup deficit. Whose long putt on the 17th green set off a wild celebration?',
    options: ['Payne Stewart', 'Tiger Woods', 'Justin Leonard', 'Davis Love III'],
    answer: 2,
    explanation:
      'American players ran onto the green before Jose Maria Olazabal had putted, which caused uproar. Olazabal missed, and Ben Crenshaw\'s team won 14.5-13.5.',
    imageId: 'us-story-232',
  },
  {
    id: 'comeback-06',
    question: 'In the 2005 final in Istanbul, which Liverpool player scored the third goal from the rebound of his own saved penalty?',
    options: ['Steven Gerrard', 'Vladimir Smicer', 'Djibril Cisse', 'Xabi Alonso'],
    answer: 3,
    explanation:
      'Liverpool scored three times in about six minutes to level at 3-3 against AC Milan. Dida had saved Alonso\'s first attempt.',
    imageId: 'e4',
  },
  {
    id: 'comeback-07',
    question: 'In 2019 Liverpool overturned a 3-0 first-leg loss to Barcelona. Who took the quick corner that set up the fourth goal at Anfield?',
    options: ['Trent Alexander-Arnold', 'Andrew Robertson', 'Jordan Henderson', 'James Milner'],
    answer: 0,
    explanation:
      'He spotted Barcelona switching off and Divock Origi swept the ball in. Origi and Georginio Wijnaldum scored two each in the 4-0 win.',
    imageId: '14',
  },
  {
    id: 'comeback-08',
    question: 'In 2016, which team became the first to win the championship Finals after trailing 3-1?',
    options: ['Golden State Warriors', 'Cleveland Cavaliers', 'Boston Celtics', 'Miami Heat'],
    answer: 1,
    explanation:
      'Kyrie Irving hit a late three-pointer in Game 7 in Oakland. Their opponents had won a record 73 regular-season games.',
    imageId: 'us-venue-061',
  },
  {
    id: 'comeback-09',
    question: 'In 2010, which hockey team came back from 3-0 down in the series, and again 3-0 down in Game 7, to beat Boston?',
    options: ['Montreal Canadiens', 'Philadelphia Flyers', 'Toronto Maple Leafs', 'Washington Capitals'],
    answer: 1,
    explanation:
      'The Flyers won Game 7 4-3 in Boston, with Simon Gagne scoring the winner. They went on to reach the Stanley Cup Final.',
    imageId: 'us-venue-059',
  },
  {
    id: 'comeback-10',
    question: 'The 1951 New York Giants erased a 13.5-game August deficit to catch which rival?',
    options: ['Philadelphia Phillies', 'Boston Braves', 'St. Louis Cardinals', 'Brooklyn Dodgers'],
    answer: 3,
    explanation:
      'The race went to a playoff, won by Bobby Thomson\'s "Shot Heard \'Round the World" off Ralph Branca at the Polo Grounds.',
    imageId: 'us-venue-134',
  },
];

export default questions;
