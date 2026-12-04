import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'trade-01',
    question: 'When Babe Ruth arrived from Boston in 1920, where did the Yankees play their home games?',
    options: ['Hilltop Park', 'Yankee Stadium', 'Polo Grounds', 'Ebbets Field'],
    answer: 2,
    explanation:
      'They shared the ballpark with the Giants. Ruth hit 54 home runs that first season, and Yankee Stadium opened across the river in 1923.',
    imageId: '17',
  },
  {
    id: 'trade-02',
    question: 'Which young center went from Los Angeles to Edmonton in the August 1988 Wayne Gretzky trade?',
    options: ['Luc Robitaille', 'Jimmy Carson', 'Bernie Nicholls', 'Marcel Dionne'],
    answer: 1,
    explanation:
      'Edmonton also got Martin Gelinas, three first-round draft picks and $15 million in cash.',
    imageId: 'us-venue-058',
  },
  {
    id: 'trade-03',
    question: 'Dallas traded Herschel Walker to Minnesota in 1989. Which future rushing champion did the Cowboys draft with a pick from that deal?',
    options: ['Barry Sanders', 'Thurman Thomas', 'Emmitt Smith', 'Terrell Davis'],
    answer: 2,
    explanation:
      'The Vikings gave up five players and a pile of draft picks, and Dallas built a team that won three Super Bowls in four seasons.',
    imageId: 'us-venue-410',
  },
  {
    id: 'trade-04',
    question: 'Eric Lindros refused to play for the team that drafted him first overall in 1991. Which team was it?',
    options: ['Quebec Nordiques', 'Hartford Whalers', 'San Jose Sharks', 'Winnipeg Jets'],
    answer: 0,
    explanation:
      'They traded him to Philadelphia in 1992 for a package that included Peter Forsberg, who won two Stanley Cups after the franchise moved to Colorado.',
    imageId: 'us-venue-082',
  },
  {
    id: 'trade-05',
    question: 'Milwaukee traded Kareem Abdul-Jabbar to the Lakers in 1975. Which future Bucks favorite came back in the deal?',
    options: ['Jamaal Wilkes', 'Junior Bridgeman', 'Norm Nixon', 'Michael Cooper'],
    answer: 1,
    explanation:
      'Milwaukee also got Brian Winters, Elmore Smith and Dave Meyers, and the club later retired Bridgeman\'s No. 2.',
    imageId: 'us-story-020',
  },
  {
    id: 'trade-06',
    question: 'Charlotte drafted Kobe Bryant 13th in 1996 and traded him to the Lakers. Which center did the Hornets get?',
    options: ['Elden Campbell', 'Nick Van Exel', 'Cedric Ceballos', 'Vlade Divac'],
    answer: 3,
    explanation:
      'Bryant came straight from Lower Merion High School near Philadelphia, and the deal helped clear room for the Lakers to sign Shaquille O\'Neal.',
    imageId: 'us-venue-081',
  },
  {
    id: 'trade-07',
    question: 'Cincinnati traded Frank Robinson to Baltimore after the 1965 season. Which pitcher was the main piece the Reds got back?',
    options: ['Jim Palmer', 'Milt Pappas', 'Dave McNally', 'Mike Cuellar'],
    answer: 1,
    explanation:
      'Robinson won the Triple Crown in 1966 and became the first player named MVP in both leagues, and the Orioles swept the World Series.',
    imageId: 'us-venue-270',
  },
  {
    id: 'trade-08',
    question: 'In 1956 the Celtics sent Ed Macauley and the rights to Cliff Hagan away to get the draft rights to Bill Russell. Which team made the deal?',
    options: ['Rochester Royals', 'Minneapolis Lakers', 'St. Louis Hawks', 'Fort Wayne Pistons'],
    answer: 2,
    explanation:
      'Russell won 11 titles in 13 seasons with Boston, and the Hawks beat the Celtics for the 1958 title with Hagan in their lineup.',
    imageId: 'us-venue-059',
  },
  {
    id: 'trade-09',
    question: 'The Mets traded a young Nolan Ryan to the California Angels in December 1971. Which infielder did they get?',
    options: ['Bobby Grich', 'Rod Carew', 'Jim Fregosi', 'Sandy Alomar'],
    answer: 2,
    explanation:
      'Fregosi had been a six-time All-Star shortstop, but Ryan threw four no-hitters for the Angels.',
    imageId: 'us-story-008',
  },
  {
    id: 'trade-10',
    question: 'In 1990 the Red Sox traded minor-league third baseman Jeff Bagwell to Houston for which relief pitcher?',
    options: ['Lee Smith', 'Jeff Reardon', 'Dennis Eckersley', 'Larry Andersen'],
    answer: 3,
    explanation:
      'Bagwell moved to first base, won the 1994 NL MVP award and was elected to the Hall of Fame in 2017.',
    imageId: 'us-venue-408',
  },
];

export default questions;
