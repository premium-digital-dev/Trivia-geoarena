import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'olyusa-01',
    question: 'The 1904 Olympics in St. Louis were staged alongside which world\'s fair?',
    options: ['The Centennial Exposition', 'The Louisiana Purchase Exposition', 'The World\'s Columbian Exposition', 'The Panama-Pacific Exposition'],
    answer: 1,
    explanation:
      'The fair marked 100 years since the Louisiana Purchase, and the Games were spread over months around it. Francis Field, the main venue, still belongs to Washington University.',
    imageId: 'us-story-227',
  },
  {
    id: 'olyusa-02',
    question: 'At the 1960 Winter Games in Squaw Valley, who led the committee that staged the opening ceremony?',
    options: ['Bob Hope', 'Cecil B. DeMille', 'Walt Disney', 'Frank Sinatra'],
    answer: 2,
    explanation:
      'Walt Disney chaired the pageantry committee. The same Games brought the U.S. men\'s hockey team its first Olympic gold.',
    imageId: 'us-story-003',
  },
  {
    id: 'olyusa-03',
    question: 'In the 1980 "Miracle on Ice" at Lake Placid, a team of American college players beat which hockey power 4-3?',
    options: ['Finland', 'Sweden', 'Czechoslovakia', 'Soviet Union'],
    answer: 3,
    explanation:
      'The Soviets had won the four previous Olympic titles. Two days later the Americans beat Finland 4-2 to clinch the gold medal.',
    imageId: '21',
  },
  {
    id: 'olyusa-04',
    question: 'The Rose Bowl drew more than 100,000 fans for the 1984 Olympic soccer final. Which country won gold?',
    options: ['France', 'Brazil', 'Yugoslavia', 'Italy'],
    answer: 0,
    explanation:
      'France beat Brazil 2-0 in front of about 101,800 people, at the time a record crowd for a soccer match in the United States.',
    imageId: '32',
  },
  {
    id: 'olyusa-05',
    question: 'Stanford Stadium in California hosted Olympic matches in 1984 in which sport?',
    options: ['Field hockey', 'Soccer', 'Athletics', 'Rugby'],
    answer: 1,
    explanation:
      'Stanford was one of four soccer venues in 1984. It went on to host Super Bowl XIX in 1985 and World Cup matches in 1994.',
    imageId: 'us-athlete-106',
  },
  {
    id: 'olyusa-06',
    question: 'At Pauley Pavilion in 1984, who became the first American woman to win the Olympic all-around gymnastics title?',
    options: ['Nadia Comaneci', 'Olga Korbut', 'Kim Zmeskal', 'Mary Lou Retton'],
    answer: 3,
    explanation:
      'Mary Lou Retton, 16, scored perfect 10s on her last two events, floor and vault, to edge Romania\'s Ecaterina Szabo.',
    imageId: 'us-story-221',
  },
  {
    id: 'olyusa-07',
    question: 'Who coached the U.S. men\'s basketball team that won gold at the Forum in Inglewood in 1984?',
    options: ['Dean Smith', 'Bob Knight', 'John Thompson', 'Chuck Daly'],
    answer: 1,
    explanation:
      'Bob Knight\'s college players, led by Michael Jordan, Patrick Ewing and Chris Mullin, won all eight of their games.',
    imageId: 'us-story-020',
  },
  {
    id: 'olyusa-08',
    question: 'Which country led the boycott of the 1984 Los Angeles Games, where the Sports Arena hosted the boxing?',
    options: ['China', 'Romania', 'Soviet Union', 'Yugoslavia'],
    answer: 2,
    explanation:
      'The Soviet Union and most of its allies stayed away, four years after the U.S.-led boycott of Moscow 1980. Romania defied the boycott and sent a team.',
    imageId: 'us-athlete-108',
  },
  {
    id: 'olyusa-09',
    question: 'The Braves\' old ballpark, Atlanta-Fulton County Stadium, hosted the 1996 Olympic baseball tournament. Who won gold?',
    options: ['Cuba', 'United States', 'Japan', 'South Korea'],
    answer: 0,
    explanation:
      'Cuba beat Japan 13-9 in the final. The ballpark was torn down in 1997, when the Braves moved into the converted Olympic Stadium, renamed Turner Field.',
    imageId: 'us-story-222',
  },
  {
    id: 'olyusa-10',
    question: 'After the 2002 pairs judging scandal in Salt Lake City, a second set of gold medals went to a pair from which country?',
    options: ['China', 'United States', 'Germany', 'Canada'],
    answer: 3,
    explanation:
      'After a French judge was suspended over her vote for the Russian pair, Jamie Sale and David Pelletier were given gold too. The skating was held at the Delta Center.',
    imageId: 'us-venue-077',
  },
];

export default questions;
