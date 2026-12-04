import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'masters-01',
    question: 'Who won the first Masters, played in 1934?',
    options: ['Gene Sarazen', 'Horton Smith', 'Craig Wood', 'Byron Nelson'],
    answer: 1,
    explanation:
      'It was then called the Augusta National Invitation Tournament. The Masters name became official in 1939.',
    imageId: 'us-venue-128',
  },
  {
    id: 'masters-02',
    question: 'Bobby Jones founded Augusta National with which New York investment banker, who ran the club and the tournament for decades?',
    options: ['Hord Hardin', 'Jack Stephens', 'Clifford Roberts', 'Fred Corcoran'],
    answer: 2,
    explanation:
      'Jones had just retired after completing his 1930 Grand Slam at Merion. Roberts served as chairman of the club and the tournament until 1976.',
    imageId: 'us-story-225',
  },
  {
    id: 'masters-03',
    question: 'Which hole, a short par 3 over Rae\'s Creek, sits at the heart of Augusta\'s Amen Corner?',
    options: ['The 16th', 'The 4th', 'The 12th', 'The 6th'],
    answer: 2,
    explanation:
      'Amen Corner covers the second shot at the 11th, the 12th and the tee shot at the 13th. Writer Herbert Warren Wind coined the name in Sports Illustrated in 1958.',
    imageId: 'us-venue-126',
  },
  {
    id: 'masters-04',
    question: 'In which year did the Masters champion first receive a green jacket?',
    options: ['1934', '1949', '1939', '1960'],
    answer: 1,
    explanation:
      'Sam Snead was the first winner to be given one. Club members had worn the jackets since 1937 so that patrons could pick them out.',
    imageId: 'us-story-232',
  },
  {
    id: 'masters-05',
    question: 'Gene Sarazen\'s 1935 double eagle, the "shot heard round the world", came on which par 5?',
    options: ['The 13th', 'The 2nd', 'The 8th', 'The 15th'],
    answer: 3,
    explanation:
      'He holed his 4-wood second shot to tie Craig Wood, then won a 36-hole playoff the next day. The Sarazen Bridge by the 15th green is named after him.',
    imageId: 'us-story-234',
  },
  {
    id: 'masters-06',
    question: 'In 1975, who became the first Black golfer to play in the Masters?',
    options: ['Lee Elder', 'Charlie Sifford', 'Calvin Peete', 'Pete Brown'],
    answer: 0,
    explanation:
      'He earned his invitation by winning the 1974 Monsanto Open. In 2021 he joined Jack Nicklaus and Gary Player as an honorary starter.',
    imageId: 'us-venue-125',
  },
  {
    id: 'masters-07',
    question: 'In 1961, who became the first golfer from outside the United States to win the Masters?',
    options: ['Peter Thomson', 'Gary Player', 'Roberto De Vicenzo', 'Bobby Locke'],
    answer: 1,
    explanation:
      'The South African won again in 1974 and 1978. In 1978 he came from seven shots behind in the final round.',
    imageId: 's54',
  },
  {
    id: 'masters-08',
    question: 'In 1968, Roberto De Vicenzo signed for a wrong score and missed a playoff. Who won the green jacket?',
    options: ['Billy Casper', 'Tommy Aaron', 'Gay Brewer', 'Bob Goalby'],
    answer: 3,
    explanation:
      'Playing partner Tommy Aaron wrote down a 4 instead of a birdie 3 at the 17th. The Argentine famously said: "What a stupid I am."',
    imageId: 'e11',
  },
  {
    id: 'masters-09',
    question: 'Who caddied for Jack Nicklaus when he won the 1986 Masters at the age of 46?',
    options: ['Angelo Argea', 'His son Jackie', 'His wife Barbara', 'Steve Williams'],
    answer: 1,
    explanation:
      'Nicklaus became the oldest Masters champion and won his 18th professional major.',
    imageId: 'us-venue-085',
  },
  {
    id: 'masters-10',
    question: 'How old was Tiger Woods when he won the 1997 Masters, becoming its youngest champion?',
    options: ['20', '23', '22', '21'],
    answer: 3,
    explanation:
      'He had left Stanford to turn professional only the previous August. He was also the first major champion of African American heritage.',
    imageId: 'us-athlete-106',
  },
];

export default questions;
