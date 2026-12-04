import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'iron-01',
    question: 'Lou Gehrig\'s streak of 2,130 straight games ended in May 1939 when he benched himself before a game in which city?',
    options: ['Cleveland', 'Detroit', 'Boston', 'Chicago'],
    answer: 1,
    explanation:
      'He handed the lineup card to the umpires at Briggs Stadium on May 2, 1939. Weeks later he was diagnosed with ALS, and he gave his "luckiest man" speech at Yankee Stadium on July 4.',
    imageId: 'us-venue-037',
  },
  {
    id: 'iron-02',
    question: 'Cal Ripken Jr. ended his record streak by sitting out a home game in September 1998. Who were the Orioles playing?',
    options: ['Boston Red Sox', 'Toronto Blue Jays', 'Cleveland Indians', 'New York Yankees'],
    answer: 3,
    explanation:
      'The streak stopped at 2,632 games, and rookie Ryan Minor started at third base in his place. Yankees players came out of their dugout to applaud Ripken.',
    imageId: 'us-venue-048',
  },
  {
    id: 'iron-03',
    question: 'Nolan Ryan pitched in the majors from 1966 to 1993, a record span. How many seasons did he play?',
    options: ['24', '25', '27', '29'],
    answer: 2,
    explanation:
      'He pitched for the Mets, Angels, Astros and Rangers and threw his last no-hitter at age 44. He retired with 5,714 strikeouts, the career record.',
    imageId: 'us-venue-041',
  },
  {
    id: 'iron-04',
    question: 'Cy Young holds the major-league record for complete games. How many did he pitch?',
    options: ['749', '646', '531', '812'],
    answer: 0,
    explanation:
      'He also holds the career records for innings pitched, 7,356, and for losses, 316. Young pitched for Boston\'s American League club at the Huntington Avenue Grounds from 1901 to 1908.',
    imageId: 'us-story-202',
  },
  {
    id: 'iron-05',
    question: 'Who holds the major-league record for most games played, with 3,562?',
    options: ['Carl Yastrzemski', 'Pete Rose', 'Hank Aaron', 'Rickey Henderson'],
    answer: 1,
    explanation:
      'Over 24 seasons he also set the records for at-bats, 14,053, and plate appearances. Most of those games came with his hometown Cincinnati Reds.',
    imageId: 'us-venue-406',
  },
  {
    id: 'iron-06',
    question: 'Before Lou Gehrig, who held the record for consecutive games played, with 1,307?',
    options: ['Wally Pipp', 'Joe Sewell', 'Fred Luderus', 'Everett Scott'],
    answer: 3,
    explanation:
      'The shortstop began his streak with the Red Sox in 1916 and saw it end with the Yankees in May 1925. Gehrig\'s own streak started only weeks later, on June 1, 1925.',
    imageId: '17',
  },
  {
    id: 'iron-07',
    question: 'Which first baseman holds the National League record of 1,207 consecutive games played?',
    options: ['Steve Garvey', 'Billy Williams', 'Stan Musial', 'Keith Hernandez'],
    answer: 0,
    explanation:
      'He passed Billy Williams\' old league mark of 1,117 in 1983, then the streak ended that July when he dislocated his thumb in a collision at home plate in San Diego.',
    imageId: 'us-story-205',
  },
  {
    id: 'iron-08',
    question: 'In 1904, Jack Chesbro of New York set the modern record for wins in a single season. How many did he win?',
    options: ['36', '38', '41', '45'],
    answer: 2,
    explanation:
      'He started 51 games for the Highlanders, who played at Hilltop Park. A wild pitch by Chesbro on the last day of the season helped Boston clinch the pennant.',
    imageId: 'us-athlete-118',
  },
  {
    id: 'iron-09',
    question: 'Which left-handed reliever holds the record for most games pitched, 1,252, over 24 seasons?',
    options: ['John Franco', 'Jesse Orosco', 'Mike Stanton', 'Dennis Eckersley'],
    answer: 1,
    explanation:
      'He pitched until he was 46, retiring after the 2003 season. With the Mets he got the final out of the 1986 World Series and flung his glove into the air.',
    imageId: 'us-story-008',
  },
  {
    id: 'iron-10',
    question: 'Carl Yastrzemski and which Orioles third baseman share the record of 23 seasons spent with a single club?',
    options: ['Cal Ripken Jr.', 'Boog Powell', 'Jim Palmer', 'Brooks Robinson'],
    answer: 3,
    explanation:
      'He played for Baltimore from 1955 to 1977 and won 16 straight Gold Gloves at third base. Yastrzemski spent all 23 of his seasons with the Red Sox.',
    imageId: 'us-venue-270',
  },
];

export default questions;
