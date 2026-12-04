import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'rb-01',
    question: 'Jim Brown retired at the peak of his career in 1966 while filming which war movie?',
    options: ['The Longest Day', 'Kelly\'s Heroes', 'The Dirty Dozen', 'Where Eagles Dare'],
    answer: 2,
    explanation:
      'Brown led the league in rushing in eight of his nine seasons with Cleveland and never missed a game.',
    imageId: 'us-venue-303',
  },
  {
    id: 'rb-02',
    question: 'As a rookie in December 1965, Gale Sayers scored six touchdowns in one game at a muddy Wrigley Field. Against which team?',
    options: ['San Francisco 49ers', 'Green Bay Packers', 'Minnesota Vikings', 'Baltimore Colts'],
    answer: 0,
    explanation:
      'The Bears won 61-20, and Sayers finished his rookie season with 22 touchdowns, a league record at the time.',
    imageId: 'us-venue-030',
  },
  {
    id: 'rb-03',
    question: 'In 1997, Barry Sanders became the third player to rush for 2,000 yards in a season. How many did he gain?',
    options: ['2,003', '2,066', '2,097', '2,053'],
    answer: 3,
    explanation:
      'When he abruptly retired before the 1999 season, he was just 1,457 yards short of Walter Payton\'s career record.',
    imageId: 'us-athlete-101',
  },
  {
    id: 'rb-04',
    question: 'Walter Payton, the Bears\' career rushing leader, was known by what nickname?',
    options: ['The Bus', 'Sweetness', 'Prime Time', 'The Juice'],
    answer: 1,
    explanation:
      'He retired in 1987 as the career rushing leader with 16,726 yards, and the league\'s Man of the Year award is named after him.',
    imageId: 'us-venue-019',
  },
  {
    id: 'rb-05',
    question: 'Earl Campbell, the 1977 Heisman winner from Texas, was known by what nickname, after his hometown?',
    options: ['The Galloping Ghost', 'The Bus', 'The Tyler Rose', 'The Diesel'],
    answer: 2,
    explanation:
      'Playing for the Houston Oilers in the Astrodome, he led the league in rushing in each of his first three seasons, 1978 to 1980.',
    imageId: 'us-venue-408',
  },
  {
    id: 'rb-06',
    question: 'In 1999, Marshall Faulk became the second player with 1,000 rushing and 1,000 receiving yards in one season. Who was the first, in 1985?',
    options: ['Marcus Allen', 'Roger Craig', 'Herschel Walker', 'Thurman Thomas'],
    answer: 1,
    explanation:
      'Craig did it for the 49ers. Faulk\'s 2,429 yards from scrimmage for the "Greatest Show on Turf" Rams were a record at the time.',
    imageId: 'us-story-006',
  },
  {
    id: 'rb-07',
    question: 'LaDainian Tomlinson won the 2006 MVP award after setting a single-season record for touchdowns. How many did he score?',
    options: ['27', '29', '33', '31'],
    answer: 3,
    explanation:
      'He ran for 28 and caught three more for San Diego, breaking the record of 28 that Shaun Alexander had set a year earlier.',
    imageId: 'us-story-205',
  },
  {
    id: 'rb-08',
    question: 'John Riggins\'s 43-yard touchdown run on fourth-and-1 swung Super Bowl XVII to Washington. Which team did they beat?',
    options: ['Dallas Cowboys', 'Miami Dolphins', 'Los Angeles Raiders', 'Denver Broncos'],
    answer: 1,
    explanation:
      'Riggins ran for 166 yards, a Super Bowl record at the time, and was named MVP of the 27-17 win at the Rose Bowl.',
    imageId: '32',
  },
  {
    id: 'rb-09',
    question: 'As a rookie in November 2007, Adrian Peterson set a single-game rushing record. How many yards did he gain?',
    options: ['278', '286', '296', '303'],
    answer: 2,
    explanation:
      'He did it for Minnesota against San Diego, beating the 295 yards Jamal Lewis ran for against Cleveland in 2003.',
    imageId: 'us-venue-022',
  },
  {
    id: 'rb-10',
    question: 'Tony Dorsett won a college national title in 1976 and a Super Bowl with Dallas the next season. Which college did he play for?',
    options: ['Pittsburgh', 'USC', 'Oklahoma', 'Notre Dame'],
    answer: 0,
    explanation:
      'He also won the 1976 Heisman Trophy, then helped the Cowboys beat Denver in Super Bowl XII as a rookie.',
    imageId: 'us-venue-410',
  },
];

export default questions;
