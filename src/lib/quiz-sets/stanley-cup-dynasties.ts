import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'stanley-01',
    question: 'The Montreal Canadiens won a record five straight Stanley Cups. Which years did that run cover?',
    options: ['1951-1955', '1956-1960', '1965-1969', '1976-1980'],
    answer: 1,
    explanation:
      'Toe Blake coached all five, with Maurice Richard, Jean Béliveau and goalie Jacques Plante leading the way.',
    imageId: 'e29',
  },
  {
    id: 'stanley-02',
    question: 'Which team did the New York Islanders sweep in the 1983 Final for their fourth straight Cup?',
    options: ['Vancouver Canucks', 'Minnesota North Stars', 'Philadelphia Flyers', 'Edmonton Oilers'],
    answer: 3,
    explanation:
      'The Islanders won a record 19 playoff series in a row from 1980 to 1984. A year later, Edmonton beat them in a rematch of the Final.',
    imageId: 'us-venue-062',
  },
  {
    id: 'stanley-03',
    question: 'How many Stanley Cups did the Edmonton Oilers win between 1984 and 1990?',
    options: ['Three', 'Four', 'Five', 'Six'],
    answer: 2,
    explanation:
      'Wayne Gretzky was part of the first four. The 1990 title came after his 1988 trade to Los Angeles, with Mark Messier as captain.',
    imageId: 'us-story-020',
  },
  {
    id: 'stanley-04',
    question: 'Lord Stanley of Preston donated the Stanley Cup in 1892 while serving in what role?',
    options: ['British Prime Minister', 'Governor General of Canada', 'Mayor of Ottawa', 'Commander of the Royal Navy'],
    answer: 1,
    explanation:
      'He bought the silver bowl in London for 10 guineas, and it was first awarded in 1893 to the Montreal Hockey Club.',
    imageId: 'us-venue-068',
  },
  {
    id: 'stanley-05',
    question: 'What does each member of a Stanley Cup-winning team get to do in the summer after the title?',
    options: ['Spend a day with the Cup', 'Keep the Cup at home for a week', 'Drink from it at the All-Star Game', 'Carry it out at the next season opener'],
    answer: 0,
    explanation:
      'A keeper from the Hockey Hall of Fame travels with the trophy at all times during these visits, which often include hometown parades.',
    imageId: 'us-venue-086',
  },
  {
    id: 'stanley-06',
    question: 'Players\' names are engraved on the Stanley Cup. What happens when its bands run out of space?',
    options: ['A brand new Cup is made', 'The names move inside the bowl', 'A new ring is added, making it taller', 'The oldest band is removed and kept at the Hockey Hall of Fame'],
    answer: 3,
    explanation:
      'Bands were retired this way in 1991, 2004 and 2018, which keeps the trophy at roughly the same size.',
    imageId: 'us-venue-084',
  },
  {
    id: 'stanley-07',
    question: 'Which team won four Stanley Cups between 1950 and 1955, just before Montreal\'s run of five?',
    options: ['Toronto Maple Leafs', 'Boston Bruins', 'Detroit Red Wings', 'Chicago Black Hawks'],
    answer: 2,
    explanation:
      'Detroit won in 1950, 1952, 1954 and 1955, led by Gordie Howe and Ted Lindsay, with Terry Sawchuk in goal for the last three.',
    imageId: 'us-venue-069',
  },
  {
    id: 'stanley-08',
    question: 'Toronto won the Cup in 1962, 1963 and 1964. In which year did the Maple Leafs win it again, beating Montreal in the Final?',
    options: ['1966', '1969', '1967', '1968'],
    answer: 2,
    explanation:
      'It was the last Final of the Original Six era, as the league doubled to 12 teams the next season.',
    imageId: 'us-venue-057',
  },
  {
    id: 'stanley-09',
    question: 'Who coached the Canadiens to four straight Stanley Cups from 1976 to 1979?',
    options: ['Scotty Bowman', 'Toe Blake', 'Al Arbour', 'Glen Sather'],
    answer: 0,
    explanation:
      'He began his career with the St. Louis Blues in 1967 and went on to win a record nine Cups as a coach, later with Pittsburgh and Detroit.',
    imageId: 'us-venue-092',
  },
  {
    id: 'stanley-10',
    question: 'Which goalie was in net for all four of the Islanders\' Cups from 1980 to 1983?',
    options: ['Glenn Resch', 'Rollie Melanson', 'Kelly Hrudey', 'Billy Smith'],
    answer: 3,
    explanation:
      'In 1979 he became the first goalie credited with a goal, as the last Islander to touch the puck before Colorado shot it into its own empty net.',
    imageId: 'us-venue-089',
  },
];

export default questions;
