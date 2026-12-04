import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'allstar-01',
    question: 'Who hit the first home run in All-Star Game history, at Comiskey Park in 1933?',
    options: ['Lou Gehrig', 'Jimmie Foxx', 'Babe Ruth', 'Chuck Klein'],
    answer: 2,
    explanation:
      'Chicago Tribune sports editor Arch Ward dreamed up the game to go with the city\'s Century of Progress fair. The American League won 4-2.',
    imageId: 'us-story-201',
  },
  {
    id: 'allstar-02',
    question: 'In the 1934 All-Star Game, Carl Hubbell struck out five future Hall of Famers in a row. Which of these was NOT one of them?',
    options: ['Babe Ruth', 'Lou Gehrig', 'Jimmie Foxx', 'Joe DiMaggio'],
    answer: 3,
    explanation:
      'Hubbell\'s screwball fanned Ruth, Gehrig, Foxx, Al Simmons and Joe Cronin at the Polo Grounds, his home park. DiMaggio did not reach the majors until 1936.',
    imageId: 'us-venue-134',
  },
  {
    id: 'allstar-03',
    question: 'Pete Rose barrelled into catcher Ray Fosse to score the winning run of the 1970 All-Star Game in which inning?',
    options: ['9th', '12th', '10th', '15th'],
    answer: 1,
    explanation:
      'The National League won 5-4 at Cincinnati\'s Riverfront Stadium, which had opened just two weeks earlier. Fosse\'s shoulder was badly hurt in the collision.',
    imageId: 'us-venue-406',
  },
  {
    id: 'allstar-04',
    question: 'The 2002 All-Star Game in Milwaukee was stopped as a tie after how many innings?',
    options: ['10', '12', '13', '11'],
    answer: 3,
    explanation:
      'Both managers ran out of pitchers, so the game ended 7-7. From 2003 to 2016 the winning league got home-field advantage in the World Series.',
    imageId: 'us-venue-045',
  },
  {
    id: 'allstar-05',
    question: 'Between 1959 and 1962, how many All-Star Games did baseball stage each summer?',
    options: ['Two', 'Three', 'Four', 'Five'],
    answer: 0,
    explanation:
      'The extra game raised money for the players\' pension fund. At Candlestick Park in 1961, a gust of wind made Stu Miller sway on the mound and he was called for a balk.',
    imageId: 'us-story-006',
  },
  {
    id: 'allstar-06',
    question: 'The first NBA All-Star Game was played in 1951 in which city?',
    options: ['New York', 'Philadelphia', 'Boston', 'Minneapolis'],
    answer: 2,
    explanation:
      'The East won at Boston Garden, and Ed Macauley of the host Celtics was named MVP.',
    imageId: 'us-venue-059',
  },
  {
    id: 'allstar-07',
    question: 'Wilt Chamberlain set an All-Star Game scoring record in 1962. How many points did he score?',
    options: ['36', '38', '42', '50'],
    answer: 2,
    explanation:
      'That same season he averaged 50.4 points a game and scored 100 in a single game in Hershey, Pennsylvania.',
    imageId: 'us-story-019',
  },
  {
    id: 'allstar-08',
    question: 'Michael Jordan took off from the free-throw line to win the 1988 Slam Dunk Contest in Chicago. Whom did he beat in the final round?',
    options: ['Dominique Wilkins', 'Spud Webb', 'Clyde Drexler', 'Larry Nance'],
    answer: 0,
    explanation:
      'Jordan had also won in 1987. The next day he scored 40 points and was named MVP of the All-Star Game at Chicago Stadium.',
    imageId: 'us-venue-060',
  },
  {
    id: 'allstar-09',
    question: 'At the 1983 All-Star Game, Wayne Gretzky scored four goals in which period?',
    options: ['First', 'Second', 'Third', 'Overtime'],
    answer: 2,
    explanation:
      'The game was played at Nassau Coliseum on Long Island, and the four-goal burst earned Gretzky the MVP award.',
    imageId: 'us-venue-089',
  },
  {
    id: 'allstar-10',
    question: 'For about three decades starting in 1980, the Pro Bowl was played in which state?',
    options: ['Florida', 'Hawaii', 'California', 'Arizona'],
    answer: 1,
    explanation:
      'It was held at Honolulu\'s Aloha Stadium almost every year until 2016, then moved to Camping World Stadium in Orlando.',
    imageId: 'us-athlete-103',
  },
];

export default questions;
