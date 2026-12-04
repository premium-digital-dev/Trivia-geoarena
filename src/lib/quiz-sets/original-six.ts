import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'six-01',
    question: 'The Original Six era began in 1942 when which team suspended operations, leaving six clubs?',
    options: ['Montreal Maroons', 'Brooklyn Americans', 'Ottawa Senators', 'Philadelphia Quakers'],
    answer: 1,
    explanation:
      'The Americans, who had shared Madison Square Garden with the Rangers, never returned, and the league stayed at six teams for 25 seasons.',
    imageId: 'us-venue-057',
  },
  {
    id: 'six-02',
    question: 'After the 1967 expansion, which new team reached the Stanley Cup Final in each of its first three seasons?',
    options: ['Philadelphia Flyers', 'Minnesota North Stars', 'St. Louis Blues', 'Los Angeles Kings'],
    answer: 2,
    explanation:
      'All six newcomers played in the same division, guaranteeing one a spot in the Final, but they were swept each time, twice by Montreal and once by Boston.',
    imageId: 'us-venue-070',
  },
  {
    id: 'six-03',
    question: 'In which year did Maple Leaf Gardens open in Toronto?',
    options: ['1926', '1931', '1936', '1940'],
    answer: 1,
    explanation:
      'Conn Smythe had it built in under six months during the Depression, and the Leafs played there until 1999.',
    imageId: 'us-story-019',
  },
  {
    id: 'six-04',
    question: 'Which playoff tradition began at Detroit\'s Olympia in 1952?',
    options: ['Throwing an octopus onto the ice', 'Throwing hats onto the ice', 'Ringing cowbells', 'Waving white towels'],
    answer: 0,
    explanation:
      'Its eight arms stood for the eight wins then needed to take the Cup, and the Red Wings swept to the title that spring.',
    imageId: 'us-venue-069',
  },
  {
    id: 'six-05',
    question: 'Who became the first Black player in the league when he debuted for Boston in January 1958?',
    options: ['Herb Carnegie', 'Willie O\'Ree', 'Mike Marson', 'Art Dorrington'],
    answer: 1,
    explanation:
      'He kept secret that he was almost completely blind in his right eye, the result of being hit by a puck.',
    imageId: 'us-venue-059',
  },
  {
    id: 'six-06',
    question: 'Chicago won its only Stanley Cup of the Original Six era in which year?',
    options: ['1955', '1958', '1961', '1964'],
    answer: 2,
    explanation:
      'Led by Bobby Hull, Stan Mikita and goalie Glenn Hall, the Black Hawks beat Detroit in the Final for their first Cup since 1938.',
    imageId: 'us-venue-060',
  },
  {
    id: 'six-07',
    question: 'Maurice Richard\'s suspension in March 1955 cost him the scoring title. Which Canadiens teammate passed him by one point?',
    options: ['Jean Béliveau', 'Dickie Moore', 'Bert Olmstead', 'Bernie Geoffrion'],
    answer: 3,
    explanation:
      'Montreal fans booed him for it, and Richard never won a scoring title in his career.',
    imageId: 'e29',
  },
  {
    id: 'six-08',
    question: 'Which Toronto defenseman scored the 1951 Cup-winning goal in overtime, then disappeared on a fishing trip that summer?',
    options: ['Bill Barilko', 'Tim Horton', 'Turk Broda', 'Ted Kennedy'],
    answer: 0,
    explanation:
      'The wreckage of his plane was not found until 1962, the year the Leafs won their next Stanley Cup.',
    imageId: 'us-venue-086',
  },
  {
    id: 'six-09',
    question: 'Which two forwards joined Gordie Howe on Detroit\'s famous "Production Line"?',
    options: [
      'Alex Delvecchio and Norm Ullman',
      'Marty Pavelich and Tony Leswick',
      'Ted Lindsay and Sid Abel',
      'Metro Prystai and Glen Skov',
    ],
    answer: 2,
    explanation:
      'In 1949-50 the three linemates finished first, second and third in league scoring.',
    imageId: 'us-venue-084',
  },
  {
    id: 'six-10',
    question: 'Which veteran goalies shared the net for Toronto\'s 1967 Stanley Cup winners?',
    options: [
      'Gump Worsley and Rogie Vachon',
      'Glenn Hall and Denis DeJordy',
      'Turk Broda and Al Rollins',
      'Johnny Bower and Terry Sawchuk',
    ],
    answer: 3,
    explanation:
      'Bower was 42 at the time, and the six-game win over Montreal was the last Final of the Original Six era.',
    imageId: 'us-venue-068',
  },
];

export default questions;
