import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'mixed-01',
    question: 'Circuit of the Americas near Austin has hosted Formula 1\'s United States Grand Prix since which year?',
    options: ['2005', '2012', '2017', '2020'],
    answer: 1,
    explanation:
      'Lewis Hamilton won the first race there in 2012. It was the first track in the US built specifically for Formula 1.',
    imageId: 'us-venue-111',
  },
  {
    id: 'mixed-02',
    question: 'What is the famous blind, downhill turn at Laguna Seca called?',
    options: ['Eau Rouge', 'The Bus Stop', 'The Corkscrew', 'Tamburello'],
    answer: 2,
    explanation:
      'The Corkscrew drops about five and a half stories in a few hundred feet. Drivers turn in before they can see where the track goes.',
    imageId: 'us-story-218',
  },
  {
    id: 'mixed-03',
    question: 'Darlington Raceway in South Carolina is known by which nickname?',
    options: ['The Track Too Tough to Tame', 'The Monster Mile', 'The Brickyard', 'The Tricky Triangle'],
    answer: 0,
    explanation:
      'Its egg-shaped oval is narrower at one end, so cars brush the wall and pick up a "Darlington stripe". The Monster Mile is Dover, and the Brickyard is Indianapolis.',
    imageId: 'us-story-215',
  },
  {
    id: 'mixed-04',
    question: 'Which famous underdog horse won the Santa Anita Handicap in 1940?',
    options: ['War Admiral', 'Citation', 'Man o\' War', 'Seabiscuit'],
    answer: 3,
    explanation:
      'Seabiscuit won at his third try, in his final race. A statue of him stands in the paddock gardens at Santa Anita.',
    imageId: 'us-venue-124',
  },
  {
    id: 'mixed-05',
    question: 'In 1950, at the West Side Tennis Club in Forest Hills, who became the first Black player at the U.S. national championships?',
    options: ['Arthur Ashe', 'Althea Gibson', 'Zina Garrison', 'Serena Williams'],
    answer: 1,
    explanation:
      'Gibson went on to win the title there in 1957 and 1958. Forest Hills hosted the US Open until it moved to Flushing Meadows in 1978.',
    imageId: 'us-story-223',
  },
  {
    id: 'mixed-06',
    question: 'The big spring tournament at Indian Wells is often called what?',
    options: ['The Desert Classic', 'The Fifth Grand Slam', 'The Sunshine Open', 'The Palm Cup'],
    answer: 1,
    explanation:
      'Its size, prize money and full fields of the best men and women in the world have earned it the nickname.',
    imageId: 'us-venue-131',
  },
  {
    id: 'mixed-07',
    question: 'In 1894, Shinnecock Hills on Long Island was a founding member of which body?',
    options: ['The PGA of America', 'The LPGA', 'The United States Golf Association', 'The R&A'],
    answer: 2,
    explanation:
      'It was one of the five clubs that formed the USGA. Shinnecock hosted the second U.S. Open in 1896 and has hosted it several times since.',
    imageId: 'us-story-234',
  },
  {
    id: 'mixed-08',
    question: 'Pocono Raceway is named for its three-cornered shape. What is its nickname?',
    options: ['The Tricky Triangle', 'The Lady in Black', 'The Big One', 'The Paperclip'],
    answer: 0,
    explanation:
      'Each of its three turns is modeled on a different track: Trenton, Indianapolis and the Milwaukee Mile.',
    imageId: 'us-venue-116',
  },
  {
    id: 'mixed-09',
    question: 'During a 1985 game at Indiana\'s Assembly Hall, coach Bob Knight threw what across the court?',
    options: ['A clipboard', 'A towel', 'A basketball', 'A chair'],
    answer: 3,
    explanation:
      'Knight was ejected in the first half against Purdue after the chair skidded past the free-throw line. He still won three national titles with Indiana.',
    imageId: 'us-venue-242',
  },
  {
    id: 'mixed-10',
    question: 'Hinkle Fieldhouse hosted the 1954 Indiana state final that inspired which film?',
    options: ['Hoosiers', 'Rudy', 'Glory Road', 'Remember the Titans'],
    answer: 0,
    explanation:
      'Tiny Milan High School beat much bigger Muncie Central on a last-second shot. The film\'s final game was shot in the same gym.',
    imageId: 'us-story-240',
  },
];

export default questions;
