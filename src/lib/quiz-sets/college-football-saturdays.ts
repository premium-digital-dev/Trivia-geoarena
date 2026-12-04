import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'college-01',
    question: 'The Rose Bowl Game in Pasadena, the oldest bowl game, carries which nickname?',
    options: ['The Big Game', 'The Granddaddy of Them All', 'The Game', 'The Iron Bowl'],
    answer: 1,
    explanation:
      'The first game was played in 1902, when Michigan routed Stanford 49-0. The stadium itself opened in 1922.',
    imageId: '32',
  },
  {
    id: 'college-02',
    question: 'Which song do Tennessee fans famously sing again and again at Neyland Stadium?',
    options: ['Sweet Home Alabama', 'Sweet Caroline', 'Hail to the Victors', 'Rocky Top'],
    answer: 3,
    explanation:
      'The bluegrass tune was written by Felice and Boudleaux Bryant and recorded by the Osborne Brothers in 1967. The Pride of the Southland band plays it all game long.',
    imageId: 'us-venue-100',
  },
  {
    id: 'college-03',
    question: 'Georgia plays "Between the Hedges" at Sanford Stadium. What actually surrounds the field?',
    options: ['Privet hedges', 'Ivy-covered walls', 'Palm trees', 'A moat'],
    answer: 0,
    explanation:
      'The privet hedges were planted when the stadium opened in 1929 and still line the field in Athens today.',
    imageId: 'us-venue-105',
  },
  {
    id: 'college-04',
    question: 'LSU\'s Tiger Stadium shares which nickname with Clemson\'s Memorial Stadium?',
    options: ['The Swamp', 'The Big House', 'Death Valley', 'The Horseshoe'],
    answer: 2,
    explanation:
      'Tiger Stadium is famous for night games. In the 1988 "Earthquake Game" against Auburn, the crowd\'s roar registered on a campus seismograph.',
    imageId: 'us-venue-098',
  },
  {
    id: 'college-05',
    question: 'Birmingham\'s Legion Field hosted the Iron Bowl for decades. Which two schools play it?',
    options: ['Alabama and LSU', 'Auburn and Georgia', 'Alabama and Tennessee', 'Alabama and Auburn'],
    answer: 3,
    explanation:
      'The rivalry is named for Birmingham\'s iron and steel industry. Today the game alternates between Tuscaloosa and Auburn.',
    imageId: 'us-athlete-109',
  },
  {
    id: 'college-06',
    question: 'Texas A&M students stand for the whole game at Kyle Field. What are they known as?',
    options: ['The 12th Man', 'The Sixth Man', 'The Red Sea', 'The Dawg Pound'],
    answer: 0,
    explanation:
      'The tradition dates to 1922, when student E. King Gill left the stands and suited up in case the injury-hit Aggies needed him against Centre.',
    imageId: 'us-venue-106',
  },
  {
    id: 'college-07',
    question: 'Yale meets which rival in the annual matchup simply called "The Game"?',
    options: ['Princeton', 'Harvard', 'Army', 'Dartmouth'],
    answer: 1,
    explanation:
      'The series began in 1875. The Yale Bowl, opened in 1914, was the first bowl-shaped stadium in the country and gave later "bowls" their name.',
    imageId: 'us-athlete-107',
  },
  {
    id: 'college-08',
    question: 'Knute Rockne\'s famous "Win one for the Gipper" speech was about which Notre Dame player?',
    options: ['Paul Hornung', 'Johnny Lujack', 'George Gipp', 'Elmer Layden'],
    answer: 2,
    explanation:
      'Gipp died in 1920, and Rockne used his story at halftime against Army in 1928. Ronald Reagan later played Gipp in the 1940 film "Knute Rockne, All American".',
    imageId: 'us-venue-104',
  },
  {
    id: 'college-09',
    question: 'Which coach led Penn State at Beaver Stadium for 46 seasons?',
    options: ['Joe Paterno', 'Bobby Bowden', 'Woody Hayes', 'Bo Schembechler'],
    answer: 0,
    explanation:
      'Paterno was head coach from 1966 to 2011 and won national titles with the 1982 and 1986 teams.',
    imageId: 'us-venue-095',
  },
  {
    id: 'college-10',
    question: 'Which two schools meet at the Cotton Bowl in Dallas during the State Fair of Texas?',
    options: ['Texas and Texas A&M', 'Texas and Oklahoma', 'Oklahoma and Nebraska', 'Texas and Arkansas'],
    answer: 1,
    explanation:
      'The Red River Rivalry is a neutral-site game, with the stadium split at the 50-yard line between burnt orange and crimson.',
    imageId: 'us-athlete-110',
  },
];

export default questions;
