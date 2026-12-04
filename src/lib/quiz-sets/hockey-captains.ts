import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'capt-01',
    question: 'Steve Yzerman was named Detroit\'s captain in 1986. In which year did he retire, still wearing the C?',
    options: ['2001', '2004', '2009', '2006'],
    answer: 3,
    explanation:
      'No one has captained a single team for longer. He lifted the Stanley Cup as captain in 1997, 1998 and 2002.',
    imageId: 'us-venue-069',
  },
  {
    id: 'capt-02',
    question: 'In 2009 Sidney Crosby became the youngest captain to win the Stanley Cup. How old was he?',
    options: ['20', '21', '22', '23'],
    answer: 1,
    explanation:
      'Pittsburgh beat Detroit 2-1 in Game 7 at Joe Louis Arena, a year after losing the Final to the same team.',
    imageId: 'us-venue-084',
  },
  {
    id: 'capt-03',
    question: 'Captains usually raise the Cup first. In 2001, Colorado\'s Joe Sakic handed it straight to which teammate?',
    options: ['Ray Bourque', 'Patrick Roy', 'Peter Forsberg', 'Rob Blake'],
    answer: 0,
    explanation:
      'The defenseman had waited 22 seasons for his first title, most of them in Boston. The Avalanche beat New Jersey in Game 7 in Denver, and he retired that summer.',
    imageId: 'us-venue-065',
  },
  {
    id: 'capt-04',
    question: 'Mark Messier is the only player to captain two different teams to the Stanley Cup. Which team did he captain to the 1990 title?',
    options: ['Calgary Flames', 'Vancouver Canucks', 'Edmonton Oilers', 'New York Islanders'],
    answer: 2,
    explanation:
      'He took over as captain when Wayne Gretzky was traded in 1988. In 1991 he was traded to the Rangers, and he led them to the 1994 Cup.',
    imageId: 'us-venue-057',
  },
  {
    id: 'capt-05',
    question: 'Montreal captain Jean Béliveau retired in 1971 after one last title. How many Stanley Cups did he win as a player?',
    options: ['8', '9', '11', '10'],
    answer: 3,
    explanation:
      'The last came in Game 7 of the 1971 Final in Chicago. His teammate Henri Richard holds the record with 11.',
    imageId: 'us-venue-060',
  },
  {
    id: 'capt-06',
    question: 'Who took over as Montreal captain in 1956 and lifted the Cup in all four of his seasons wearing the C?',
    options: ['Doug Harvey', 'Maurice Richard', 'Bernie Geoffrion', 'Dickie Moore'],
    answer: 1,
    explanation:
      'He followed Butch Bouchard and retired after the fifth straight title in 1960. Doug Harvey then wore the C for one season before Béliveau took over.',
    imageId: 'e29',
  },
  {
    id: 'capt-07',
    question: 'Since 1948, players at which position have not been allowed to act as captain on the ice?',
    options: ['Defenseman', 'Center', 'Goaltender', 'Winger'],
    answer: 2,
    explanation:
      'Vancouver named Roberto Luongo captain in 2008, but a teammate had to handle the on-ice duties, such as talking to the referees.',
    imageId: 'us-venue-087',
  },
  {
    id: 'capt-08',
    question: 'Which Flyers captain lifted the Stanley Cup in 1974 and 1975?',
    options: ['Bill Barber', 'Reggie Leach', 'Bernie Parent', 'Bobby Clarke'],
    answer: 3,
    explanation:
      'Philadelphia was the first team from the 1967 expansion to win the Cup. Clarke also won the Hart Trophy as league MVP three times.',
    imageId: 'us-venue-082',
  },
  {
    id: 'capt-09',
    question: 'Which defenseman captained the New York Islanders to four straight Stanley Cups from 1980 to 1983?',
    options: ['Denis Potvin', 'Bryan Trottier', 'Clark Gillies', 'Mike Bossy'],
    answer: 0,
    explanation:
      'He took the C from Clark Gillies in 1979 and won the Norris Trophy as the best defenseman three times.',
    imageId: 'us-venue-089',
  },
  {
    id: 'capt-10',
    question: 'Besides one captain wearing the "C", how many alternate captains wearing an "A" may a team dress for a game?',
    options: ['One', 'Two', 'Three', 'Four'],
    answer: 1,
    explanation:
      'A team that has no captain may dress three alternates instead. Only the captain and alternates may discuss rulings with the referees.',
    imageId: 'us-venue-085',
  },
];

export default questions;
