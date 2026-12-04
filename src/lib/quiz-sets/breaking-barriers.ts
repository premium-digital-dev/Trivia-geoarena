import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'barrier-01',
    question: 'Jackie Robinson broke baseball\'s color line in April 1947 with which team?',
    options: ['New York Giants', 'Brooklyn Dodgers', 'Boston Braves', 'Cleveland Indians'],
    answer: 1,
    explanation:
      'He debuted at Ebbets Field on April 15, 1947, and was named the first Rookie of the Year. In 1997 his No. 42 was retired by every major-league team.',
    imageId: 'us-story-209',
  },
  {
    id: 'barrier-02',
    question: 'Larry Doby became the first Black player in the American League in July 1947. Which team did he play for?',
    options: ['Chicago White Sox', 'St. Louis Browns', 'Cleveland Indians', 'Detroit Tigers'],
    answer: 2,
    explanation:
      'He made his debut at Comiskey Park, 11 weeks after Jackie Robinson\'s. In 1978 he became the second Black manager in the majors, with the White Sox.',
    imageId: 'us-story-201',
  },
  {
    id: 'barrier-03',
    question: 'At the 1936 Berlin Olympics, which German long jumper befriended Jesse Owens and was first to congratulate him on his win?',
    options: ['Luz Long', 'Rudolf Harbig', 'Hans Woellke', 'Erich Borchmeyer'],
    answer: 0,
    explanation:
      'Long took the silver medal and walked arm in arm with Owens in the stadium. He was killed fighting in World War II in 1943.',
    imageId: '16',
  },
  {
    id: 'barrier-04',
    question: 'Althea Gibson won Wimbledon in 1957 and 1958. In which other sport did she later become a pioneer?',
    options: ['Bowling', 'Basketball', 'Volleyball', 'Golf'],
    answer: 3,
    explanation:
      'In 1964 she became the first Black woman to play on the LPGA Tour. Her 1957 Wimbledon win made her the first Black champion there.',
    imageId: 's101',
  },
  {
    id: 'barrier-05',
    question: 'Arthur Ashe won the 1975 Wimbledon final as the underdog. Whom did he beat?',
    options: ['Bjorn Borg', 'Jimmy Connors', 'Ilie Nastase', 'Ken Rosewall'],
    answer: 1,
    explanation:
      'Ashe, then 31, won in four sets by feeding the defending champion soft, low shots that took away his pace. Ashe had already won the first U.S. Open of the Open Era in 1968.',
    imageId: '9',
  },
  {
    id: 'barrier-06',
    question: 'In the 1973 "Battle of the Sexes", Billie Jean King beat which former Wimbledon champion?',
    options: ['Bobby Riggs', 'Jack Kramer', 'Pancho Gonzales', 'Don Budge'],
    answer: 0,
    explanation:
      'King won in straight sets in front of more than 30,000 fans at the Houston Astrodome. Riggs, then 55, had won Wimbledon back in 1939.',
    imageId: 'us-venue-408',
  },
  {
    id: 'barrier-07',
    question: 'Which president signed Title IX, the law that opened up school and college sports to women, in 1972?',
    options: ['Lyndon B. Johnson', 'Gerald Ford', 'Richard Nixon', 'Jimmy Carter'],
    answer: 2,
    explanation:
      'The law bans sex discrimination in education programs that receive federal money. It never mentions sports, yet it transformed women\'s college athletics.',
    imageId: 'us-story-214',
  },
  {
    id: 'barrier-08',
    question: 'At the 1960 Rome Olympics, Wilma Rudolph became the first American woman to win how many track and field golds at one Games?',
    options: ['Two', 'Four', 'Five', 'Three'],
    answer: 3,
    explanation:
      'She won the 100 m, the 200 m and the 4x100 m relay. As a child she had worn a leg brace after polio.',
    imageId: 'e24',
  },
  {
    id: 'barrier-09',
    question: 'Willie O\'Ree became hockey\'s first Black player in the top league in 1958. Which team did he play for?',
    options: ['Montreal Canadiens', 'Toronto Maple Leafs', 'Boston Bruins', 'Detroit Red Wings'],
    answer: 2,
    explanation:
      'He made his debut at the Montreal Forum while nearly blind in his right eye after being hit by a puck. He entered the Hockey Hall of Fame in 2018.',
    imageId: 'e29',
  },
  {
    id: 'barrier-10',
    question: 'Kathrine Switzer ran the 1967 Boston Marathon as a registered entrant. What bib number did she wear?',
    options: ['199', '261', '314', '1967'],
    answer: 1,
    explanation:
      'Race official Jock Semple tried to rip the number off her mid-race. Women were first officially allowed to enter Boston in 1972.',
    imageId: 'us-athlete-119',
  },
];

export default questions;
