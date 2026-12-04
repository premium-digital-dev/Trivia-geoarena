import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'hockey-01',
    question: 'In the 1980 "Miracle on Ice" at Lake Placid, the U.S. college team beat the Soviet Union by what score?',
    options: ['2-1', '4-3', '5-2', '3-2'],
    answer: 1,
    explanation:
      'Captain Mike Eruzione scored the winner midway through the third period. The Americans then beat Finland two days later to clinch the gold medal.',
    imageId: '21',
  },
  {
    id: 'hockey-02',
    question: 'A riot broke out at the Montreal Forum in March 1955 after which Canadiens star was suspended?',
    options: ['Jean Béliveau', 'Doug Harvey', 'Jacques Plante', 'Maurice Richard'],
    answer: 3,
    explanation:
      'League president Clarence Campbell banned "the Rocket" for the rest of the season. When Campbell showed up at the Forum, a tear-gas bomb went off and the game was forfeited.',
    imageId: 'e29',
  },
  {
    id: 'hockey-03',
    question: 'Which of these teams was NOT one of hockey\'s "Original Six"?',
    options: ['Boston Bruins', 'Toronto Maple Leafs', 'Philadelphia Flyers', 'Chicago Black Hawks'],
    answer: 2,
    explanation:
      'The Original Six era ran from 1942 to 1967. The Flyers arrived in the 1967 expansion, which doubled the league to 12 teams.',
    imageId: 'us-venue-069',
  },
  {
    id: 'hockey-04',
    question: 'The 1919 Stanley Cup Final in Seattle was abandoned with no winner. Why?',
    options: ['A players\' strike', 'The Spanish flu epidemic', 'A fire at the arena', 'The end of World War I'],
    answer: 1,
    explanation:
      'The series between Montreal and the Seattle Metropolitans stood tied when several Canadiens fell ill. Defenseman Joe Hall died of the flu days later.',
    imageId: 'us-venue-068',
  },
  {
    id: 'hockey-05',
    question: 'Bobby Orr\'s famous "flying goal" in overtime won the 1970 Stanley Cup against which team?',
    options: ['St. Louis Blues', 'Chicago Black Hawks', 'New York Rangers', 'Montreal Canadiens'],
    answer: 0,
    explanation:
      'Orr was tripped as he scored and flew through the air in front of the net. It completed a sweep and gave Boston its first Cup since 1941.',
    imageId: 'us-venue-059',
  },
  {
    id: 'hockey-06',
    question: 'Which Rangers captain guaranteed a playoff win in 1994 and then lifted the Stanley Cup at Madison Square Garden?',
    options: ['Brian Leetch', 'Adam Graves', 'Mark Messier', 'Mike Richter'],
    answer: 2,
    explanation:
      'He backed up his promise with a hat trick against the Devils, and the Rangers beat Vancouver in Game 7 of the Final to end a drought dating back to 1940.',
    imageId: 'us-venue-057',
  },
  {
    id: 'hockey-07',
    question: 'At the Forum in Inglewood in 1994, Wayne Gretzky scored his 802nd goal to pass whose career record?',
    options: ['Marcel Dionne', 'Phil Esposito', 'Bobby Hull', 'Gordie Howe'],
    answer: 3,
    explanation:
      'Gretzky scored it for the Los Angeles Kings against Vancouver on March 23, 1994. He retired in 1999 with 894 goals and 2,857 points.',
    imageId: 'us-story-020',
  },
  {
    id: 'hockey-08',
    question: 'Who scored the shootout winner in the first Winter Classic, played in the snow in Buffalo in 2008?',
    options: ['Sidney Crosby', 'Evgeni Malkin', 'Ryan Miller', 'Alex Ovechkin'],
    answer: 0,
    explanation:
      'Pittsburgh beat the Sabres 2-1 in front of more than 71,000 fans at the Bills\' football stadium. The outdoor game became an annual New Year\'s Day fixture.',
    imageId: 'us-venue-009',
  },
  {
    id: 'hockey-09',
    question: 'Who scored with 34 seconds left in Moscow to win the 1972 Summit Series for Canada?',
    options: ['Phil Esposito', 'Paul Henderson', 'Bobby Clarke', 'Yvan Cournoyer'],
    answer: 1,
    explanation:
      'His goal in Game 8 at the Luzhniki Palace of Sports gave Canada a 6-5 win and the series by four wins to three, with one tie.',
    imageId: 'e17',
  },
  {
    id: 'hockey-10',
    question: 'At the 1960 Winter Olympics in Squaw Valley, what did the U.S. men\'s hockey team win?',
    options: ['Silver', 'Bronze', 'Gold', 'Nothing, after finishing fourth'],
    answer: 2,
    explanation:
      'Twenty years before the Miracle on Ice, the Americans upset Canada and the Soviet Union, then beat Czechoslovakia to take their first Olympic hockey gold.',
    imageId: 'us-story-003',
  },
];

export default questions;
