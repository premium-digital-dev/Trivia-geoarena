import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'mgr-01',
    question: 'Connie Mack managed the Philadelphia Athletics from their first season in 1901. For how many seasons did he run the team from the dugout?',
    options: ['40', '45', '50', '53'],
    answer: 2,
    explanation:
      'Mack, who also owned the club, managed in a business suit rather than a uniform and won five World Series with Philadelphia.',
    imageId: 'us-venue-403',
  },
  {
    id: 'mgr-02',
    question: 'Casey Stengel\'s Yankees won the World Series in five straight seasons, a record that still stands. Which years?',
    options: ['1949-1953', '1936-1940', '1947-1951', '1950-1954'],
    answer: 0,
    explanation:
      'Stengel later managed the expansion New York Mets, who lost 120 games in their first season in 1962.',
    imageId: '12',
  },
  {
    id: 'mgr-03',
    question: 'Joe McCarthy won seven World Series with the Yankees. With which team did he win his first pennant, in 1929?',
    options: ['St. Louis Cardinals', 'Pittsburgh Pirates', 'Chicago Cubs', 'Boston Red Sox'],
    answer: 2,
    explanation:
      'He became the first manager to win pennants in both leagues, and his seven titles in New York tie Casey Stengel for the most by a manager.',
    imageId: 'us-venue-030',
  },
  {
    id: 'mgr-04',
    question: 'Sparky Anderson became the first manager to win the World Series in both leagues. Which American League team did he do it with?',
    options: ['Baltimore Orioles', 'Detroit Tigers', 'Oakland Athletics', 'Kansas City Royals'],
    answer: 1,
    explanation:
      'He won with Cincinnati\'s "Big Red Machine" in 1975 and 1976, then with a 1984 team that started the season 35-5.',
    imageId: 'us-venue-406',
  },
  {
    id: 'mgr-05',
    question: 'Tommy Lasorda managed the Dodgers to World Series titles in 1981 and which other year?',
    options: ['1977', '1985', '1990', '1988'],
    answer: 3,
    explanation:
      'His underdog team beat Oakland in five games, with Orel Hershiser named Series MVP. Lasorda managed the club from 1976 to 1996.',
    imageId: 'us-venue-029',
  },
  {
    id: 'mgr-06',
    question: 'From 1991 to 2005, Bobby Cox\'s Braves won a record number of consecutive division titles. How many?',
    options: ['11', '14', '12', '15'],
    answer: 1,
    explanation:
      'The 1994 strike season, when no titles were awarded, is not counted. Cox also retired with the record for most ejections by a manager.',
    imageId: 'us-story-222',
  },
  {
    id: 'mgr-07',
    question: 'Orioles manager Earl Weaver summed up his winning formula as pitching, defense and what?',
    options: ['The three-run homer', 'The stolen base', 'The sacrifice bunt', 'The hit-and-run'],
    answer: 0,
    explanation:
      'Weaver won four pennants and the 1970 World Series with Baltimore, and was famous for his heated arguments with umpires.',
    imageId: 'us-venue-270',
  },
  {
    id: 'mgr-08',
    question: 'When Tony La Russa retired for good in 2022, he ranked second in career wins among managers. Who is first?',
    options: ['John McGraw', 'Connie Mack', 'Bobby Cox', 'Joe Torre'],
    answer: 1,
    explanation:
      'The leader won 3,731 games. La Russa won World Series titles with Oakland in 1989 and St. Louis in 2006 and 2011.',
    imageId: 'us-venue-032',
  },
  {
    id: 'mgr-09',
    question: 'Which manager, nicknamed "Little Napoleon", led the New York Giants for three decades?',
    options: ['Bill Terry', 'Leo Durocher', 'Mel Ott', 'John McGraw'],
    answer: 3,
    explanation:
      'Between 1902 and 1932 he won ten pennants and three World Series with the Giants.',
    imageId: 'us-venue-134',
  },
  {
    id: 'mgr-10',
    question: 'Which manager is credited with the saying "Nice guys finish last"?',
    options: ['Billy Martin', 'Leo Durocher', 'Casey Stengel', 'Earl Weaver'],
    answer: 1,
    explanation:
      'He said it about the rival Giants in 1946 while managing Brooklyn, then later managed the Giants to the 1951 pennant and the 1954 title.',
    imageId: 'us-story-209',
  },
];

export default questions;
