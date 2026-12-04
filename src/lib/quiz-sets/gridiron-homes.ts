import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'gridiron-01',
    question: 'Lambeau Field, a pro football home since 1957, stands in which Wisconsin city?',
    options: ['Milwaukee', 'Madison', 'Green Bay', 'Appleton'],
    answer: 2,
    explanation:
      'It is the longest continuously used home stadium in the NFL. The "Lambeau Leap" into the stands began with LeRoy Butler in 1993.',
    imageId: 'us-venue-026',
  },
  {
    id: 'gridiron-02',
    question: 'Chicago\'s lakefront stadium was renamed Soldier Field in 1925 as a memorial to whom?',
    options: ['Civil War veterans', 'Soldiers of World War I', 'Chicago firefighters', 'Soldiers of the Spanish-American War'],
    answer: 1,
    explanation:
      'It opened in 1924 as Municipal Grant Park Stadium. The Bears moved in from Wrigley Field in 1971.',
    imageId: 'us-venue-019',
  },
  {
    id: 'gridiron-03',
    question: 'Which Guinness world record did Kansas City\'s Arrowhead Stadium set in 2014?',
    options: ['Largest seating capacity', 'Highest altitude', 'Loudest crowd roar', 'Biggest video board'],
    answer: 2,
    explanation:
      'Fans hit 142.2 decibels during a game against the Patriots in September 2014, the loudest ever measured at an outdoor stadium.',
    imageId: 'us-venue-021',
  },
  {
    id: 'gridiron-04',
    question: 'What was the Houston Astrodome nicknamed when it opened in 1965?',
    options: ['The Eighth Wonder of the World', 'The House That Ruth Built', 'The Big Shed', 'The Jewel of the Gulf'],
    answer: 0,
    explanation:
      'It was the first domed multipurpose stadium, home to the Oilers and Astros. The grass died under its roof, so artificial turf went in for 1966.',
    imageId: 'us-venue-408',
  },
  {
    id: 'gridiron-05',
    question: 'AT&T Stadium, the Cowboys\' home since 2009, is in which Texas city?',
    options: ['Dallas', 'Irving', 'Fort Worth', 'Arlington'],
    answer: 3,
    explanation:
      'It has a retractable roof and a huge video board hanging over the field. Before it, the Cowboys played at Texas Stadium in Irving.',
    imageId: 'us-venue-001',
  },
  {
    id: 'gridiron-06',
    question: 'What was the famous feature of Texas Stadium\'s roof?',
    options: ['A retractable glass panel', 'A hole over the field', 'An inflatable fabric dome', 'A rooftop garden'],
    answer: 1,
    explanation:
      'The roof covered the seats but left the field open, "so God can watch His favorite team". The stadium opened in 1971 and was demolished in 2010.',
    imageId: 'us-venue-410',
  },
  {
    id: 'gridiron-07',
    question: 'Which two teams share SoFi Stadium in Inglewood, California?',
    options: ['Rams and Raiders', 'Chargers and Raiders', 'Rams and Chargers', 'Rams and 49ers'],
    answer: 2,
    explanation:
      'SoFi opened in 2020, and in February 2022 it hosted Super Bowl LVI, which the Rams won on their home field.',
    imageId: 's110',
  },
  {
    id: 'gridiron-08',
    question: 'MetLife Stadium, home of the Giants and Jets, is in which state?',
    options: ['New Jersey', 'New York', 'Connecticut', 'Pennsylvania'],
    answer: 0,
    explanation:
      'It sits in East Rutherford in the Meadowlands. It opened in 2010 next to the old Giants Stadium, which it replaced.',
    imageId: 'us-venue-015',
  },
  {
    id: 'gridiron-09',
    question: 'Allegiant Stadium near the Las Vegas Strip opened in 2020 for the Raiders. Which city did they leave?',
    options: ['Los Angeles', 'San Diego', 'St. Louis', 'Oakland'],
    answer: 3,
    explanation:
      'The Raiders played their last season at the Oakland Coliseum in 2019. Allegiant Stadium is covered by a translucent roof.',
    imageId: 'us-venue-002',
  },
  {
    id: 'gridiron-10',
    question: 'The Superdome in New Orleans became a shelter for thousands during which 2005 hurricane?',
    options: ['Andrew', 'Katrina', 'Rita', 'Harvey'],
    answer: 1,
    explanation:
      'The storm tore holes in the roof. The Saints came home in September 2006, when Steve Gleason\'s blocked punt sparked a win over the Falcons.',
    imageId: 'us-venue-240',
  },
];

export default questions;
