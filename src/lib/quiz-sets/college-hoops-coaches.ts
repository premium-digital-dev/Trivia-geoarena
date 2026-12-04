import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'hoopcoach-01',
    question: 'Starting in 1967, John Wooden\'s UCLA won a record run of consecutive national titles. How many in a row?',
    options: ['Five', 'Six', 'Seven', 'Eight'],
    answer: 2,
    explanation:
      'The Bruins also won 88 games in a row, a streak Notre Dame ended in January 1974.',
    imageId: 'us-story-221',
  },
  {
    id: 'hoopcoach-02',
    question: 'Before he coached, John Wooden was a three-time All-American guard at which school?',
    options: ['Indiana', 'Indiana State', 'Notre Dame', 'Purdue'],
    answer: 3,
    explanation:
      'He later became the first person enshrined in the Basketball Hall of Fame as both a player and a coach.',
    imageId: 'us-story-240',
  },
  {
    id: 'hoopcoach-03',
    question: 'Jerry Tarkanian\'s UNLV won the 1990 national final by a record 30 points. Which team did they beat?',
    options: ['Georgia Tech', 'Arkansas', 'Duke', 'Kansas'],
    answer: 2,
    explanation:
      'The 103-73 rout came in Denver, and Tarkanian was famous for chewing on a towel during games.',
    imageId: 'us-venue-065',
  },
  {
    id: 'hoopcoach-04',
    question: 'Kentucky coach Adolph Rupp played his college basketball at Kansas under which coach?',
    options: ['Phog Allen', 'James Naismith', 'Hank Iba', 'Doc Meanwell'],
    answer: 0,
    explanation:
      'Rupp coached Kentucky from 1930 to 1972, and the downtown arena in Lexington has carried his name since it opened in 1976.',
    imageId: 'us-story-212',
  },
  {
    id: 'hoopcoach-05',
    question: 'North Carolina coach Dean Smith was known for which spread-the-floor stalling offense, used before the shot clock?',
    options: ['Triangle offense', 'Four Corners', 'Princeton offense', 'Flex offense'],
    answer: 1,
    explanation:
      'Smith won national titles in 1982 and 1993, both in New Orleans, and retired in 1997 with a then-record 879 wins.',
    imageId: 'us-venue-240',
  },
  {
    id: 'hoopcoach-06',
    question: 'Who dunked Dereck Whittenburg\'s long air ball at the buzzer to win Jim Valvano\'s NC State the 1983 title?',
    options: ['Thurl Bailey', 'Sidney Lowe', 'Lorenzo Charles', 'Cozell McQueen'],
    answer: 2,
    explanation:
      'The Wolfpack beat Houston\'s "Phi Slama Jama" 54-52 in Albuquerque, and Valvano ran around the court looking for someone to hug.',
    imageId: 'us-story-229',
  },
  {
    id: 'hoopcoach-07',
    question: 'Bob Knight\'s unbeaten 1976 Indiana team beat which Big Ten rival in the national final?',
    options: ['Purdue', 'Ohio State', 'Michigan State', 'Michigan'],
    answer: 3,
    explanation:
      'Indiana won 86-68 in Philadelphia, and center Kent Benson was named the Final Four\'s Most Outstanding Player.',
    imageId: 'us-venue-242',
  },
  {
    id: 'hoopcoach-08',
    question: 'Before Duke, Mike Krzyzewski played for Bob Knight at which school?',
    options: ['Army', 'Indiana', 'Navy', 'Ohio State'],
    answer: 0,
    explanation:
      'He later coached Army himself for five seasons before Duke hired him in 1980.',
    imageId: 'us-athlete-114',
  },
  {
    id: 'hoopcoach-09',
    question: 'Dean Smith coached the U.S. men to Olympic basketball gold in which year?',
    options: ['1972', '1976', '1980', '1984'],
    answer: 1,
    explanation:
      'The Americans beat Yugoslavia in the final, four years after their disputed loss to the Soviet Union in Munich.',
    imageId: 'us-story-214',
  },
  {
    id: 'hoopcoach-10',
    question: 'Which seven-foot center anchored Hank Iba\'s Oklahoma A&M, the first school to win back-to-back NCAA titles?',
    options: ['George Mikan', 'Bob Kurland', 'Clyde Lovellette', 'Alex Groza'],
    answer: 1,
    explanation:
      'The Aggies won in 1945 and 1946, both finals at Madison Square Garden, and Iba later coached the U.S. to Olympic gold in 1964 and 1968.',
    imageId: 'us-venue-057',
  },
];

export default questions;
