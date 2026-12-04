import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'perfect-01',
    question: 'Which catcher leapt into Don Larsen\'s arms after the final out of his 1956 World Series perfect game?',
    options: ['Elston Howard', 'Roy Campanella', 'Yogi Berra', 'Bill Dickey'],
    answer: 2,
    explanation:
      'Larsen struck out pinch-hitter Dale Mitchell to finish a 2-0 win over the Brooklyn Dodgers in Game 5. The leap became one of baseball\'s most famous photos.',
    imageId: '12',
  },
  {
    id: 'perfect-02',
    question: 'In October 2010, Roy Halladay threw only the second no-hitter in postseason history. Which team did he hold hitless?',
    options: ['Atlanta Braves', 'Cincinnati Reds', 'San Francisco Giants', 'St. Louis Cardinals'],
    answer: 1,
    explanation:
      'It came in Game 1 of the Division Series, his first career postseason start, and the Phillies won 4-0. Earlier that season he had pitched a perfect game against the Marlins.',
    imageId: 'us-story-206',
  },
  {
    id: 'perfect-03',
    question: 'Whose blown call on what should have been the 27th out cost Detroit\'s Armando Galarraga a perfect game in June 2010?',
    options: ['Joe West', 'Don Denkinger', 'Angel Hernandez', 'Jim Joyce'],
    answer: 3,
    explanation:
      'The umpire called Cleveland\'s Jason Donald safe at first, then tearfully apologized after seeing the replay. The next day Galarraga brought the lineup card out to him and they shook hands.',
    imageId: 'us-venue-037',
  },
  {
    id: 'perfect-04',
    question: 'Nolan Ryan threw his seventh and final no-hitter in May 1991, at the age of 44. Which team did he no-hit?',
    options: ['Toronto Blue Jays', 'Oakland Athletics', 'Detroit Tigers', 'Kansas City Royals'],
    answer: 0,
    explanation:
      'Pitching for the Texas Rangers at Arlington Stadium, he struck out 16. His sixth no-hitter had come against Oakland less than a year earlier.',
    imageId: 'us-venue-041',
  },
  {
    id: 'perfect-05',
    question: 'Mark Buehrle\'s 2009 perfect game for the White Sox was saved by a leaping ninth-inning catch at the wall. Who made it?',
    options: ['Scott Podsednik', 'DeWayne Wise', 'Jermaine Dye', 'Aaron Rowand'],
    answer: 1,
    explanation:
      'The outfielder had just entered the game as a defensive replacement in center field, and he robbed Gabe Kapler of a home run to lead off the ninth.',
    imageId: 'us-venue-031',
  },
  {
    id: 'perfect-06',
    question: 'In June 2012, which Giants pitcher matched Sandy Koufax\'s record of 14 strikeouts in a perfect game?',
    options: ['Tim Lincecum', 'Madison Bumgarner', 'Matt Cain', 'Ryan Vogelsong'],
    answer: 2,
    explanation:
      'He beat the Houston Astros 10-0 in San Francisco, the first perfect game in Giants history. Gregor Blanco helped with a diving catch in right-center in the seventh.',
    imageId: 'us-venue-039',
  },
  {
    id: 'perfect-07',
    question: 'Oakland\'s Dallas Braden pitched a perfect game on Mother\'s Day 2010, weeks after a public spat with which star for crossing his mound?',
    options: ['Alex Rodriguez', 'Derek Jeter', 'David Ortiz', 'Manny Ramirez'],
    answer: 0,
    explanation:
      'Braden won 4-0 at the Coliseum with his grandmother, who had raised him, watching from the stands.',
    imageId: 'us-venue-056',
  },
  {
    id: 'perfect-08',
    question: 'In June 2012, who threw the first no-hitter in New York Mets history?',
    options: ['Tom Seaver', 'Dwight Gooden', 'R.A. Dickey', 'Johan Santana'],
    answer: 3,
    explanation:
      'It came against St. Louis in the franchise\'s 51st season. Tom Seaver and Dwight Gooden both threw no-hitters only after leaving the Mets.',
    imageId: 'us-venue-049',
  },
  {
    id: 'perfect-09',
    question: 'Mark Buehrle, Dallas Braden and Félix Hernández all threw perfect games between 2009 and 2012 against the same team. Which one?',
    options: ['Houston Astros', 'Florida Marlins', 'Tampa Bay Rays', 'Minnesota Twins'],
    answer: 2,
    explanation:
      'Hernández\'s gem came in Seattle in August 2012 and was the first perfect game in Mariners history.',
    imageId: 'us-venue-040',
  },
  {
    id: 'perfect-10',
    question: 'Who pitched the first perfect game in major-league history, in June 1880?',
    options: ['Lee Richmond', 'John Montgomery Ward', 'Pud Galvin', 'Old Hoss Radbourn'],
    answer: 0,
    explanation:
      'Richmond did it for Worcester on June 12, 1880. Providence\'s John Montgomery Ward threw the second perfect game just five days later.',
    imageId: 'us-story-237',
  },
];

export default questions;
