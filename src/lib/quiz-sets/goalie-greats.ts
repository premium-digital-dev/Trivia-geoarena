import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'goalie-01',
    question: 'Besides the mask, Montreal\'s Jacques Plante pioneered which goaltending habit?',
    options: ['The butterfly style', 'Leaving his crease to play the puck', 'Using a curved stick', 'The two-pad stack'],
    answer: 1,
    explanation:
      'He won six Vezina Trophies with Montreal and shared a seventh with Glenn Hall in St. Louis in 1969.',
    imageId: 'us-venue-057',
  },
  {
    id: 'goalie-02',
    question: 'Ken Dryden won the Conn Smythe Trophy as playoff MVP in 1971. What made it remarkable?',
    options: [
      'He had played only six regular-season games',
      'He was the first American to win it',
      'He played for the losing team',
      'He was 40 years old',
    ],
    answer: 0,
    explanation:
      'He was still a rookie the next season and won the Calder Trophy in 1972, on the way to six Stanley Cups with Montreal.',
    imageId: 'e29',
  },
  {
    id: 'goalie-03',
    question: 'Patrick Roy became the first player to win the Conn Smythe Trophy three times. With which team did he win the third, in 2001?',
    options: ['Montreal Canadiens', 'Quebec Nordiques', 'Colorado Avalanche', 'Detroit Red Wings'],
    answer: 2,
    explanation:
      'His first two came with Montreal in 1986 and 1993; the first time, he was a 20-year-old rookie.',
    imageId: 'us-venue-065',
  },
  {
    id: 'goalie-04',
    question: 'Martin Brodeur retired as the career leader in wins by a goalie. How many did he finish with?',
    options: ['691', '551', '625', '703'],
    answer: 0,
    explanation:
      'He spent all but a handful of games with the New Jersey Devils and won the Stanley Cup in 1995, 2000 and 2003.',
    imageId: 'us-venue-084',
  },
  {
    id: 'goalie-05',
    question: 'Dominik Hasek became the first goalie to win the Hart Trophy as league MVP twice, in 1997 and 1998. Which team did he play for then?',
    options: ['Detroit Red Wings', 'Buffalo Sabres', 'Chicago Blackhawks', 'Ottawa Senators'],
    answer: 1,
    explanation:
      'Nicknamed "The Dominator," he later won the Stanley Cup with Detroit in 2002 and 2008.',
    imageId: 'us-venue-086',
  },
  {
    id: 'goalie-06',
    question: 'Bernie Parent was playoff MVP in 1974 as the Flyers won their first Stanley Cup. Which team did they beat in the Final?',
    options: ['New York Rangers', 'Buffalo Sabres', 'Boston Bruins', 'Chicago Black Hawks'],
    answer: 2,
    explanation:
      'Parent posted a 1-0 shutout in the clinching Game 6, then won the Conn Smythe Trophy again in 1975.',
    imageId: 'us-venue-082',
  },
  {
    id: 'goalie-07',
    question: 'Georges Vezina, for whom the top goaltending award is named, was known by what nickname?',
    options: ['The Gumper', 'Mr. Zero', 'The China Wall', 'The Chicoutimi Cucumber'],
    answer: 3,
    explanation:
      'He collapsed during a game in November 1925 and died of tuberculosis the next year, and the Canadiens\' owners donated the trophy in his honor.',
    imageId: 'us-story-019',
  },
  {
    id: 'goalie-08',
    question: 'In the 1952 playoffs, Terry Sawchuk backstopped Detroit to the Stanley Cup with what record?',
    options: ['8 wins, 0 losses', '8 wins, 1 loss', '8 wins, 2 losses', '8 wins, 3 losses'],
    answer: 0,
    explanation:
      'He posted four shutouts and allowed only five goals as the Red Wings swept Toronto and Montreal.',
    imageId: 'us-venue-069',
  },
  {
    id: 'goalie-09',
    question: 'As a Chicago rookie in 1969-70, Tony Esposito set a modern record for shutouts in one season. How many did he post?',
    options: ['11', '13', '15', '17'],
    answer: 2,
    explanation:
      'He won both the Calder Trophy and the Vezina Trophy that season, while his older brother Phil was a scoring star in Boston.',
    imageId: 'us-venue-060',
  },
  {
    id: 'goalie-10',
    question: 'In 1979, who became the first goalie in the league to be credited with scoring a goal?',
    options: ['Ron Hextall', 'Billy Smith', 'Chico Resch', 'Gerry Cheevers'],
    answer: 1,
    explanation:
      'He was the last player to touch the puck before a Colorado Rockies player sent it into his own empty net; Ron Hextall became the first goalie to shoot one in, in 1987.',
    imageId: 'us-venue-089',
  },
];

export default questions;
