import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'homer-01',
    question: 'When Babe Ruth hit 60 home runs in 1927, whose single-season record did he break?',
    options: ['Lou Gehrig\'s', 'His own', 'Rogers Hornsby\'s', 'Hack Wilson\'s'],
    answer: 1,
    explanation:
      'He had hit 59 in 1921. Lou Gehrig, batting behind him in the 1927 lineup, finished second in the league with 47.',
    imageId: 'us-story-237',
  },
  {
    id: 'homer-02',
    question: 'Roger Maris hit his 61st home run on the last day of the 1961 season. Which team was he facing?',
    options: ['Baltimore Orioles', 'Detroit Tigers', 'Chicago White Sox', 'Boston Red Sox'],
    answer: 3,
    explanation:
      'Rookie Tracy Stallard gave it up at Yankee Stadium. It was the only run of a 1-0 Yankees win.',
    imageId: '12',
  },
  {
    id: 'homer-03',
    question: 'Hank Aaron hit No. 715 in Atlanta in April 1974. How many home runs did he finish his career with?',
    options: ['755', '745', '762', '733'],
    answer: 0,
    explanation:
      'He hit his last ones back in Milwaukee, playing for the Brewers in 1976. His total stood as the record for 33 years.',
    imageId: 'us-story-222',
  },
  {
    id: 'homer-04',
    question: 'Carlton Fisk waved his home run fair in the 12th inning of Game 6 of the 1975 World Series. Who were the Red Sox playing?',
    options: ['Pittsburgh Pirates', 'Cincinnati Reds', 'Los Angeles Dodgers', 'Oakland Athletics'],
    answer: 1,
    explanation:
      'The ball struck the left-field foul pole at Fenway Park to force a Game 7. The visitors won that deciding game the next night.',
    imageId: '17',
  },
  {
    id: 'homer-05',
    question: 'Which Brooklyn pitcher gave up Bobby Thomson\'s pennant-winning "Shot Heard \'Round the World" in 1951?',
    options: ['Don Newcombe', 'Carl Erskine', 'Ralph Branca', 'Preacher Roe'],
    answer: 2,
    explanation:
      'He came on in relief of Don Newcombe in the ninth inning at the Polo Grounds. Thomson\'s three-run homer turned a 4-2 deficit into a 5-4 Giants win.',
    imageId: 'us-venue-134',
  },
  {
    id: 'homer-06',
    question: 'Which Yankees pitcher gave up Bill Mazeroski\'s home run that ended the 1960 World Series?',
    options: ['Whitey Ford', 'Bob Turley', 'Art Ditmar', 'Ralph Terry'],
    answer: 3,
    explanation:
      'The blast over the left-field wall at Forbes Field won Game 7 for Pittsburgh, 10-9. Two years later the same pitcher was named World Series MVP.',
    imageId: 'us-story-204',
  },
  {
    id: 'homer-07',
    question: 'In June 1932 at Philadelphia\'s Shibe Park, which Yankee became the first modern-era player to hit four home runs in one game?',
    options: ['Lou Gehrig', 'Babe Ruth', 'Tony Lazzeri', 'Bill Dickey'],
    answer: 0,
    explanation:
      'The feat was overshadowed in the next day\'s papers because John McGraw announced his retirement as Giants manager that same day.',
    imageId: 'us-venue-403',
  },
  {
    id: 'homer-08',
    question: 'Mickey Mantle\'s blast at Washington\'s Griffith Stadium in April 1953 gave birth to which baseball phrase?',
    options: ['Moonshot', 'Tape-measure home run', 'Grand slam', 'Walk-off'],
    answer: 1,
    explanation:
      'Yankees publicist Red Patterson went looking for where the ball landed and announced it had traveled 565 feet. The exact distance is still debated.',
    imageId: 'us-story-203',
  },
  {
    id: 'homer-09',
    question: 'Mark McGwire broke Roger Maris\'s record with his 62nd home run in September 1998. Which team was he facing?',
    options: ['Cincinnati Reds', 'Houston Astros', 'Chicago Cubs', 'Pittsburgh Pirates'],
    answer: 2,
    explanation:
      'It was a low line drive off Steve Trachsel that barely cleared the left-field wall in St. Louis. Sammy Sosa, his rival in the home run chase, was playing right field that night.',
    imageId: 'us-venue-409',
  },
  {
    id: 'homer-10',
    question: 'Home runs that clear the left-field bleachers at Chicago\'s Wrigley Field land on which street?',
    options: ['Waveland Avenue', 'Sheffield Avenue', 'Addison Street', 'Clark Street'],
    answer: 0,
    explanation:
      'Fans known as ballhawks wait there with gloves to catch them. Inside the park, bleacher fans traditionally throw back home run balls hit by visiting players.',
    imageId: 'us-venue-030',
  },
];

export default questions;
