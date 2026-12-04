import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'olyhock-01',
    question: 'Whose call of "Do you believe in miracles? Yes!" marked the end of the 1980 U.S. win over the Soviets?',
    options: ['Jim McKay', 'Al Michaels', 'Bob Costas', 'Howard Cosell'],
    answer: 1,
    explanation:
      'He worked the game for ABC alongside Ken Dryden, and much of the country saw it on tape delay that evening.',
    imageId: '21',
  },
  {
    id: 'olyhock-02',
    question: 'Which Soviet goalie was pulled after the first period of the Miracle on Ice?',
    options: ['Vladimir Myshkin', 'Nikolai Khabibulin', 'Vladislav Tretiak', 'Arturs Irbe'],
    answer: 2,
    explanation:
      'Coach Viktor Tikhonov sent in Vladimir Myshkin after Mark Johnson tied the game 2-2 with one second left in the period.',
    imageId: 'e29',
  },
  {
    id: 'olyhock-03',
    question: 'Which family had a father on the 1960 gold-medal team at Squaw Valley and a son on the 1980 Miracle team?',
    options: ['Broten', 'Cleary', 'Suter', 'Christian'],
    answer: 3,
    explanation:
      'Bill Christian played in 1960 alongside his brother Roger, and his son Dave won gold in 1980. The family also founded the Christian Brothers hockey stick company.',
    imageId: 'us-story-003',
  },
  {
    id: 'olyhock-04',
    question: 'Before the Miracle on Ice, Herb Brooks won three NCAA titles coaching which school?',
    options: ['Boston University', 'Minnesota', 'Wisconsin', 'North Dakota'],
    answer: 1,
    explanation:
      'The Golden Gophers won in 1974, 1976 and 1979, and Brooks later coached the U.S. to silver at Salt Lake City in 2002.',
    imageId: 'us-venue-086',
  },
  {
    id: 'olyhock-05',
    question: 'Canada\'s men won gold at Salt Lake City in 2002. How many years had passed since their previous Olympic hockey title?',
    options: ['50', '42', '60', '30'],
    answer: 0,
    explanation:
      'Mario Lemieux\'s team beat the U.S. 5-2 in the final, ending a drought that went back to Oslo in 1952.',
    imageId: 'us-venue-077',
  },
  {
    id: 'olyhock-06',
    question: 'Sidney Crosby\'s "golden goal" in overtime at Vancouver in 2010 beat which American goalie?',
    options: ['Tim Thomas', 'Jonathan Quick', 'Ryan Miller', 'Rick DiPietro'],
    answer: 2,
    explanation:
      'Zach Parise had forced overtime by scoring with 24 seconds left in regulation, and Canada won the final 3-2.',
    imageId: 'us-venue-084',
  },
  {
    id: 'olyhock-07',
    question: 'Which country won men\'s gold at Nagano in 1998, the first Olympics with players from the top pro league?',
    options: ['Russia', 'Czech Republic', 'Canada', 'Finland'],
    answer: 1,
    explanation:
      'Goalie Dominik Hasek was nearly unbeatable, and Petr Svoboda scored the only goal of a 1-0 final against Russia.',
    imageId: 'us-venue-069',
  },
  {
    id: 'olyhock-08',
    question: 'Which country won the first Olympic women\'s hockey tournament, at Nagano in 1998?',
    options: ['Canada', 'Finland', 'Sweden', 'United States'],
    answer: 3,
    explanation:
      'The Americans beat Canada 3-1 in the final, and Canada went on to win the next four Olympic titles.',
    imageId: 'us-venue-059',
  },
  {
    id: 'olyhock-09',
    question: 'Who scored the shootout winner when the U.S. women beat Canada for gold at Pyeongchang in 2018?',
    options: ['Jocelyne Lamoureux-Davidson', 'Hilary Knight', 'Monique Lamoureux-Morando', 'Amanda Kessel'],
    answer: 0,
    explanation:
      'Goalie Maddie Rooney then stopped Meghan Agosta to give the Americans their first gold in women\'s hockey since 1998.',
    imageId: 'us-venue-092',
  },
  {
    id: 'olyhock-10',
    question: 'The Soviet Union won hockey gold at its very first Winter Olympics. Which Games were they?',
    options: ['Oslo 1952', 'Cortina d\'Ampezzo 1956', 'Squaw Valley 1960', 'Innsbruck 1964'],
    answer: 1,
    explanation:
      'It began a run of seven golds in nine Games through 1988, with the American upsets of 1960 and 1980 the only breaks.',
    imageId: 'us-venue-070',
  },
];

export default questions;
