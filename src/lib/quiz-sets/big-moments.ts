import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'moment-01',
    question: 'Bobby Thomson\'s "Shot Heard Round the World" won the 1951 pennant at the Polo Grounds. Which team did his Giants beat?',
    options: ['Boston Braves', 'St. Louis Cardinals', 'Brooklyn Dodgers', 'Philadelphia Phillies'],
    answer: 2,
    explanation:
      'Thomson hit a three-run homer off Ralph Branca in the ninth inning of a playoff game, and radio announcer Russ Hodges shouted "The Giants win the pennant!" four times.',
    imageId: 'us-venue-134',
  },
  {
    id: 'moment-02',
    question: 'The "Immaculate Reception" happened at Three Rivers Stadium in 1972. Who made the catch?',
    options: ['Franco Harris', 'Lynn Swann', 'Terry Bradshaw', 'John Stallworth'],
    answer: 0,
    explanation:
      'A deflected Bradshaw pass bounced toward the turf, and Harris scooped it up and ran in the winning touchdown against the Raiders. It was the Steelers\' first playoff win.',
    imageId: 'us-venue-405',
  },
  {
    id: 'moment-03',
    question: 'In 1971, Madison Square Garden hosted the "Fight of the Century". Who beat Muhammad Ali?',
    options: ['George Foreman', 'Joe Frazier', 'Ken Norton', 'Sonny Liston'],
    answer: 1,
    explanation:
      'Frazier knocked Ali down with a left hook in the 15th round and won a unanimous decision. It was Ali\'s first loss as a professional.',
    imageId: 'us-venue-057',
  },
  {
    id: 'moment-04',
    question: 'Who won the 1927 "Long Count" heavyweight title fight at Soldier Field?',
    options: ['Jack Dempsey', 'Joe Louis', 'Max Schmeling', 'Gene Tunney'],
    answer: 3,
    explanation:
      'Dempsey knocked Tunney down in the seventh round but was slow to go to a neutral corner, so the count started late. Tunney got up and won on points.',
    imageId: 'us-venue-019',
  },
  {
    id: 'moment-05',
    question: 'Stanford Stadium hosted Super Bowl XIX in 1985. Which quarterback was named its MVP?',
    options: ['Dan Marino', 'John Elway', 'Joe Montana', 'Jim Kelly'],
    answer: 2,
    explanation:
      'Montana threw for 331 yards and three touchdowns as the 49ers beat Marino\'s Dolphins 38-16, a short drive from their home in San Francisco.',
    imageId: 'us-athlete-106',
  },
  {
    id: 'moment-06',
    question: 'Payne Stewart won the 1999 U.S. Open at Pinehurst No. 2 with a putt on the last hole. Whom did he beat by one stroke?',
    options: ['Tiger Woods', 'Phil Mickelson', 'David Duval', 'Vijay Singh'],
    answer: 1,
    explanation:
      'Stewart holed a 15-foot par putt to win. Mickelson played carrying a pager, ready to leave if his wife went into labor with their first child.',
    imageId: 'us-venue-128',
  },
  {
    id: 'moment-07',
    question: 'At Wrigley Field in the 1932 World Series, which slugger is said to have "called his shot" before a home run?',
    options: ['Babe Ruth', 'Lou Gehrig', 'Jimmie Foxx', 'Hack Wilson'],
    answer: 0,
    explanation:
      'Whether Ruth really pointed to the bleachers before hitting the homer is still argued about. Gehrig homered on the very next pitch.',
    imageId: 'us-venue-030',
  },
  {
    id: 'moment-08',
    question: 'The Superdome reopened after Hurricane Katrina with a Monday night Saints win in 2006. Who did they beat?',
    options: ['Dallas Cowboys', 'Carolina Panthers', 'Tampa Bay Buccaneers', 'Atlanta Falcons'],
    answer: 3,
    explanation:
      'Steve Gleason blocked a punt in the first quarter and the Saints won 23-3. A statue of the block, called "Rebirth", now stands outside the stadium.',
    imageId: 'us-venue-240',
  },
  {
    id: 'moment-09',
    question: 'At WrestleMania III in 1987, in front of a record crowd at the Pontiac Silverdome, Hulk Hogan body-slammed whom?',
    options: ['King Kong Bundy', 'Andre the Giant', 'Big John Studd', 'The Undertaker'],
    answer: 1,
    explanation:
      'The slam of the 500-pound Andre was the high point of a show announced at 93,173 fans, at the time a record for an indoor event in North America.',
    imageId: 'us-athlete-101',
  },
  {
    id: 'moment-10',
    question: 'Bobby Jones completed golf\'s Grand Slam at Merion in 1930. Whose 1-iron shot there in 1950 became one of golf\'s most famous photos?',
    options: ['Sam Snead', 'Byron Nelson', 'Ben Hogan', 'Arnold Palmer'],
    answer: 2,
    explanation:
      'Sixteen months after a near-fatal car crash, Hogan hit the 1-iron to the 72nd green, made par and won the U.S. Open in a playoff the next day.',
    imageId: 'us-story-225',
  },
];

export default questions;
