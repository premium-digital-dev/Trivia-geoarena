import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'hoops-01',
    question: 'Wilt Chamberlain scored 100 points for the Philadelphia Warriors in a 1962 game in Hershey, Pennsylvania. Who was the opponent?',
    options: ['Boston Celtics', 'New York Knicks', 'Syracuse Nationals', 'Los Angeles Lakers'],
    answer: 1,
    explanation:
      'The Warriors won 169-147 on March 2, 1962. No TV cameras were there, so the night lives on mostly through radio and newspaper accounts.',
    imageId: 'us-story-019',
  },
  {
    id: 'hoops-02',
    question: 'When the pro shot clock debuted in the 1954-55 season, how long did a team get to shoot?',
    options: ['20 seconds', '30 seconds', '24 seconds', '35 seconds'],
    answer: 2,
    explanation:
      'Syracuse Nationals owner Danny Biasone got the number by dividing a 48-minute game (2,880 seconds) by about 120 shots. A 19-18 Fort Wayne win over Minneapolis in 1950 had shown how slow games could get.',
    imageId: 'us-venue-069',
  },
  {
    id: 'hoops-03',
    question: 'Kareem Abdul-Jabbar passed Wilt Chamberlain as the career scoring leader with a skyhook on April 5, 1984. In which city was that game played?',
    options: ['Los Angeles', 'Salt Lake City', 'Las Vegas', 'Phoenix'],
    answer: 2,
    explanation:
      'The Utah Jazz played some home games at Las Vegas\' Thomas & Mack Center that season. Kareem retired in 1989 with 38,387 points.',
    imageId: 'us-story-020',
  },
  {
    id: 'hoops-04',
    question: 'In which season did the NBA first use the 3-point line?',
    options: ['1967-68', '1976-77', '1984-85', '1979-80'],
    answer: 3,
    explanation:
      'Boston\'s Chris Ford is credited with the league\'s first three-pointer in October 1979. The rival ABA, home of the Indiana Pacers, had used the shot since its first season in 1967.',
    imageId: 'us-venue-079',
  },
  {
    id: 'hoops-05',
    question: 'The Boston Celtics won eight championships in a row. Which years did that streak cover?',
    options: ['1957-1964', '1959-1966', '1960-1967', '1962-1969'],
    answer: 1,
    explanation:
      'Bill Russell anchored every one of those teams, and Red Auerbach coached all eight before handing the job to Russell in 1966.',
    imageId: 'us-venue-059',
  },
  {
    id: 'hoops-06',
    question: 'Oscar Robertson averaged a triple-double over the whole 1961-62 season. Which team did he play for?',
    options: ['Milwaukee Bucks', 'St. Louis Hawks', 'Cincinnati Royals', 'Rochester Royals'],
    answer: 2,
    explanation:
      'He averaged 30.8 points, 12.5 rebounds and 11.4 assists. No player matched the feat until Russell Westbrook in 2016-17.',
    imageId: 'us-venue-071',
  },
  {
    id: 'hoops-07',
    question: 'In 1961-62, Wilt Chamberlain set the single-season scoring record. How many points did he average per game?',
    options: ['50.4', '44.8', '41.5', '37.6'],
    answer: 0,
    explanation:
      'He also averaged 48.5 minutes a game, more than the length of regulation, because he hardly ever left the floor, even in overtime. His Warriors franchise later moved to the Bay Area.',
    imageId: 'us-venue-061',
  },
  {
    id: 'hoops-08',
    question: 'The first game of the league that became the NBA was played on November 1, 1946. In which city?',
    options: ['New York', 'Boston', 'Chicago', 'Toronto'],
    answer: 3,
    explanation:
      'The New York Knickerbockers beat the Toronto Huskies 68-66 at Maple Leaf Gardens. The league was called the Basketball Association of America until 1949.',
    imageId: 'us-venue-057',
  },
  {
    id: 'hoops-09',
    question: 'The 1971-72 Los Angeles Lakers set a record winning streak. How many games in a row did they win?',
    options: ['27 games', '24 games', '30 games', '33 games'],
    answer: 3,
    explanation:
      'The streak ran from November 1971 until the Milwaukee Bucks ended it in January 1972. The Lakers finished 69-13 and won the title.',
    imageId: 'us-venue-058',
  },
  {
    id: 'hoops-10',
    question: 'Which team ended Boston\'s run of eight straight titles by winning the 1967 championship?',
    options: ['Philadelphia 76ers', 'Los Angeles Lakers', 'St. Louis Hawks', 'San Francisco Warriors'],
    answer: 0,
    explanation:
      'Wilt Chamberlain\'s 76ers went 68-13, beat the Celtics in the Eastern Division finals and then the San Francisco Warriors in the Finals.',
    imageId: 'us-venue-082',
  },
];

export default questions;
