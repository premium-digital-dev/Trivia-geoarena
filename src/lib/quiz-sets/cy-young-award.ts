import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'cy-01',
    question: 'Which baseball commissioner created the Cy Young Award in 1956?',
    options: ['Happy Chandler', 'Ford Frick', 'Bowie Kuhn', 'Kenesaw Mountain Landis'],
    answer: 1,
    explanation:
      'The award honored the pitcher Cy Young, who had died in November 1955 at the age of 88.',
    imageId: 'us-story-237',
  },
  {
    id: 'cy-02',
    question: 'Denton True Young got the nickname "Cy" as a shortened form of what?',
    options: ['Cyrus', 'Cyril', 'Cyclone', 'Cypress'],
    answer: 2,
    explanation:
      'The name came from his blazing fastball early in his career. In 1903 he started the first modern World Series game for Boston at the Huntington Avenue Grounds.',
    imageId: 'us-story-202',
  },
  {
    id: 'cy-03',
    question: 'Which pitcher won a record seven Cy Young Awards?',
    options: ['Randy Johnson', 'Greg Maddux', 'Steve Carlton', 'Roger Clemens'],
    answer: 3,
    explanation:
      'He won them with four teams: the Red Sox, Blue Jays, Yankees and Astros. The first came in 1986, the year he also won the American League MVP award.',
    imageId: '17',
  },
  {
    id: 'cy-04',
    question: 'Greg Maddux won four straight Cy Young Awards from 1992 to 1995. With which team did he win the first, before joining Atlanta?',
    options: ['Chicago Cubs', 'Cincinnati Reds', 'San Diego Padres', 'Los Angeles Dodgers'],
    answer: 0,
    explanation:
      'He signed with the Braves as a free agent after the 1992 season. Randy Johnson later matched the four in a row, from 1999 to 2002 with Arizona.',
    imageId: 'us-venue-030',
  },
  {
    id: 'cy-05',
    question: 'Randy Johnson won five Cy Young Awards. With which team did he win his first, in 1995?',
    options: ['Montreal Expos', 'Seattle Mariners', 'Houston Astros', 'Arizona Diamondbacks'],
    answer: 1,
    explanation:
      'The 6-foot-10 lefty went 18-2 that year in the Kingdome. His other four came in the National League, making him one of the few winners in both leagues.',
    imageId: 'us-story-213',
  },
  {
    id: 'cy-06',
    question: 'How many Cy Young Awards did Sandy Koufax win?',
    options: ['Two', 'Four', 'Five', 'Three'],
    answer: 3,
    explanation:
      'He won in 1963, 1965 and 1966, each time unanimously and when one award covered both leagues. He began his career in 1955 with the Brooklyn Dodgers at Ebbets Field.',
    imageId: 'us-story-209',
  },
  {
    id: 'cy-07',
    question: 'In 1972, Steve Carlton won the Cy Young for a last-place Phillies team that won only 59 games. How many of those did he win?',
    options: ['24', '27', '25', '30'],
    answer: 1,
    explanation:
      'That was nearly half of the club\'s victories. Carlton went on to win three more Cy Young Awards with Philadelphia, in 1977, 1980 and 1982.',
    imageId: 'us-venue-407',
  },
  {
    id: 'cy-08',
    question: 'In 1977, who became the first American League relief pitcher to win the Cy Young Award?',
    options: ['Sparky Lyle', 'Goose Gossage', 'Rollie Fingers', 'Dan Quisenberry'],
    answer: 0,
    explanation:
      'He pitched for the World Series champion Yankees. Mike Marshall of the Dodgers had become the first reliever in either league to win it, in 1974.',
    imageId: '12',
  },
  {
    id: 'cy-09',
    question: 'In 1981, which Dodgers pitcher became the first to win Rookie of the Year and the Cy Young Award in the same season?',
    options: ['Orel Hershiser', 'Fernando Valenzuela', 'Dwight Gooden', 'Bob Welch'],
    answer: 1,
    explanation:
      'The Mexican left-hander set off "Fernandomania" by winning his first eight starts. The Dodgers won the World Series that fall.',
    imageId: 'us-venue-029',
  },
  {
    id: 'cy-10',
    question: 'The 1969 American League Cy Young vote ended in the award\'s first tie. Detroit\'s Denny McLain shared it with which Orioles pitcher?',
    options: ['Jim Palmer', 'Dave McNally', 'Mike Cuellar', 'Pat Dobson'],
    answer: 2,
    explanation:
      'McLain had won 31 games the year before, the last 30-win season in the majors. Cuellar, a screwball specialist from Cuba, helped Baltimore reach the World Series in 1969.',
    imageId: 'us-venue-270',
  },
];

export default questions;
