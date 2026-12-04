import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'finals-01',
    question: 'How many championships did Bill Russell win as a Boston Celtics player?',
    options: ['8', '10', '11', '13'],
    answer: 2,
    explanation:
      'Russell won 11 titles in 13 seasons from 1957 to 1969, the last two as player-coach. The Finals MVP trophy has carried his name since 2009.',
    imageId: 'us-venue-059',
  },
  {
    id: 'finals-02',
    question: 'Michael Jordan\'s title-winning jumper in Game 6 of the 1998 Finals in Salt Lake City came over which defender?',
    options: ['Karl Malone', 'Bryon Russell', 'John Stockton', 'Jeff Hornacek'],
    answer: 1,
    explanation:
      'Jordan stripped Malone, then hit the shot with 5.2 seconds left. The Bulls won 87-86 for their sixth title in eight years.',
    imageId: 'us-venue-077',
  },
  {
    id: 'finals-03',
    question: 'Who limped onto the Madison Square Garden court before Game 7 of the 1970 Finals?',
    options: ['Walt Frazier', 'Dave DeBusschere', 'Bill Bradley', 'Willis Reed'],
    answer: 3,
    explanation:
      'Reed hit the first two baskets despite a torn thigh muscle, and Frazier added 36 points and 19 assists as the Knicks beat the Lakers for their first title.',
    imageId: 'us-venue-057',
  },
  {
    id: 'finals-04',
    question: 'In 1969, who became the only Finals MVP ever chosen from the losing team?',
    options: ['Jerry West', 'Elgin Baylor', 'Wilt Chamberlain', 'John Havlicek'],
    answer: 0,
    explanation:
      'It was the first Finals MVP ever handed out. The Celtics won Game 7 at the Forum 108-106, with the Lakers\' victory balloons still hanging in the rafters.',
    imageId: 'us-story-020',
  },
  {
    id: 'finals-05',
    question: 'Whose backpedaling corner three forced overtime in Game 6 of the 2013 Finals in Miami?',
    options: ['Chris Bosh', 'Mike Miller', 'Ray Allen', 'Shane Battier'],
    answer: 2,
    explanation:
      'Bosh grabbed the offensive rebound and found Allen in the corner. The Heat won in overtime, then beat the Spurs in Game 7.',
    imageId: 'us-venue-311',
  },
  {
    id: 'finals-06',
    question: 'How many Finals MVP awards did Michael Jordan win with the Chicago Bulls?',
    options: ['6', '4', '5', '8'],
    answer: 0,
    explanation:
      'Jordan won the award in all six of his Finals, in 1991-93 and 1996-98, and none of those series went to a Game 7.',
    imageId: 'us-venue-060',
  },
  {
    id: 'finals-07',
    question: 'Who was Finals MVP in all three of the Lakers\' title runs from 2000 to 2002?',
    options: ['Kobe Bryant', 'Shaquille O\'Neal', 'Robert Horry', 'Derek Fisher'],
    answer: 1,
    explanation:
      'O\'Neal won three straight Finals MVPs as the Lakers beat the Pacers, 76ers and Nets. Only Michael Jordan had done that before.',
    imageId: 'us-venue-058',
  },
  {
    id: 'finals-08',
    question: 'Who was Finals MVP when the Spurs beat the Heat in 2014?',
    options: ['Tim Duncan', 'Tony Parker', 'Manu Ginobili', 'Kawhi Leonard'],
    answer: 3,
    explanation:
      'San Antonio won 4-1, avenging its loss to Miami in the 2013 Finals. It was Tim Duncan\'s fifth and last title.',
    imageId: 'us-venue-064',
  },
  {
    id: 'finals-09',
    question: 'Stephen Curry won his first Finals MVP in 2022. Which team did the Warriors beat?',
    options: ['Boston Celtics', 'Cleveland Cavaliers', 'Miami Heat', 'Toronto Raptors'],
    answer: 0,
    explanation:
      'Golden State won the series 4-2, clinching it on the road in Game 6. It was Curry\'s fourth championship.',
    imageId: 'us-venue-061',
  },
  {
    id: 'finals-10',
    question: 'Who was Finals MVP when the Denver Nuggets won their first championship in 2023?',
    options: ['Jamal Murray', 'Nikola Jokic', 'Aaron Gordon', 'Michael Porter Jr.'],
    answer: 1,
    explanation:
      'Denver beat the Miami Heat 4-1, clinching the title at home. It was the franchise\'s first trip to the Finals.',
    imageId: 'us-venue-065',
  },
];

export default questions;
