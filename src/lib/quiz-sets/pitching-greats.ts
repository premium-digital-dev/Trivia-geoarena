import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'pitch-01',
    question: 'Which Cincinnati pitcher threw no-hitters in back-to-back starts in June 1938, a feat no one else has managed?',
    options: ['Bucky Walters', 'Paul Derringer', 'Johnny Vander Meer', 'Carl Hubbell'],
    answer: 2,
    explanation:
      'The first came against the Boston Bees at Crosley Field. The second came four days later in the first night game ever played at Brooklyn\'s Ebbets Field.',
    imageId: 'us-venue-404',
  },
  {
    id: 'pitch-02',
    question: 'In 1968, the "Year of the Pitcher", Bob Gibson of the Cardinals posted what earned run average?',
    options: ['1.12', '1.53', '0.96', '1.73'],
    answer: 0,
    explanation:
      'It remains the lowest ERA of the live-ball era for a qualifying pitcher. After that season the leagues lowered the pitcher\'s mound from 15 inches to 10.',
    imageId: 'us-venue-409',
  },
  {
    id: 'pitch-03',
    question: 'Sandy Koufax pitched a perfect game in September 1965, winning 1-0. Which team did he beat?',
    options: ['Cincinnati Reds', 'Pittsburgh Pirates', 'Houston Astros', 'Chicago Cubs'],
    answer: 3,
    explanation:
      'Opposing pitcher Bob Hendley allowed just one hit himself. It was the fourth no-hitter of Koufax\'s career, one in each season from 1962 to 1965.',
    imageId: 'us-venue-029',
  },
  {
    id: 'pitch-04',
    question: 'Walter Johnson holds the major-league record for career shutouts. How many did he throw?',
    options: ['90', '110', '79', '69'],
    answer: 1,
    explanation:
      'He spent his whole career, from 1907 to 1927, with the Washington Senators. He was one of the five original inductees into the Hall of Fame in 1936.',
    imageId: 'us-story-203',
  },
  {
    id: 'pitch-05',
    question: 'In 1973, Nolan Ryan of the California Angels set the modern single-season strikeout record. How many batters did he strike out?',
    options: ['367', '349', '383', '401'],
    answer: 2,
    explanation:
      'He broke Sandy Koufax\'s mark of 382 from 1965 by one. Ryan also threw two of his no-hitters that same season.',
    imageId: 'us-venue-047',
  },
  {
    id: 'pitch-06',
    question: 'Who won the very first Cy Young Award, in 1956?',
    options: ['Don Newcombe', 'Whitey Ford', 'Warren Spahn', 'Robin Roberts'],
    answer: 0,
    explanation:
      'The Brooklyn Dodgers ace also won the MVP award that year. Only one Cy Young was given for both leagues until 1967, when each league got its own.',
    imageId: 'us-story-209',
  },
  {
    id: 'pitch-07',
    question: 'In April 1986 at Fenway Park, Roger Clemens set a record by striking out how many batters in a nine-inning game?',
    options: ['18', '19', '21', '20'],
    answer: 3,
    explanation:
      'He did it against the Seattle Mariners and matched his own record ten years later in Detroit. Kerry Wood tied the mark as a Cubs rookie in 1998.',
    imageId: '17',
  },
  {
    id: 'pitch-08',
    question: 'In 1959, which Pittsburgh pitcher threw 12 perfect innings against the Milwaukee Braves, only to lose in the 13th?',
    options: ['Vern Law', 'Harvey Haddix', 'Bob Friend', 'Elroy Face'],
    answer: 1,
    explanation:
      'An error by third baseman Don Hoak ended the perfect game in the 13th. Lew Burdette went the distance for Milwaukee, and the Braves won 1-0.',
    imageId: 'us-venue-045',
  },
  {
    id: 'pitch-09',
    question: 'In the 1905 World Series, which Giants pitcher threw three complete-game shutouts?',
    options: ['Joe McGinnity', 'Mordecai Brown', 'Christy Mathewson', 'Rube Waddell'],
    answer: 2,
    explanation:
      'He did it in six days against the Philadelphia Athletics. Every game of that Series ended in a shutout, and the Giants won it four games to one.',
    imageId: 'us-venue-134',
  },
  {
    id: 'pitch-10',
    question: 'In 1904 at Boston\'s Huntington Avenue Grounds, who pitched the American League\'s first perfect game?',
    options: ['Addie Joss', 'Jack Chesbro', 'Rube Waddell', 'Cy Young'],
    answer: 3,
    explanation:
      'He beat the Philadelphia Athletics and their ace Rube Waddell 3-0 on May 5, 1904. Addie Joss threw the league\'s second perfect game four years later.',
    imageId: 'us-story-202',
  },
];

export default questions;
