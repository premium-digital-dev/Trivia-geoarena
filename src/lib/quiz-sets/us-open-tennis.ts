import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'usopen-01',
    question: 'Arthur Ashe won the 1968 US Open as an amateur, so the $14,000 first prize went to the man he beat in the final. Who was he?',
    options: ['Rod Laver', 'Tom Okker', 'Ken Rosewall', 'Clark Graebner'],
    answer: 1,
    explanation:
      'Ashe, then a U.S. Army lieutenant, took home only his daily expenses after a five-set final at Forest Hills. The Dutchman Okker was a registered player and could accept the money.',
    imageId: 'us-story-223',
  },
  {
    id: 'usopen-02',
    question: 'In 1970, the US Open became the first Grand Slam tournament to use which innovation?',
    options: ['A shot clock', 'The tiebreak', 'Electronic line calling', 'A retractable roof'],
    answer: 1,
    explanation:
      'It was a sudden-death, best-of-nine-points version devised by Jimmy Van Alen, who had also founded the Tennis Hall of Fame at the Newport Casino.',
    imageId: 'us-athlete-102',
  },
  {
    id: 'usopen-03',
    question: 'Who is the only player to win US Open singles titles on grass, clay and hard courts?',
    options: ['Chris Evert', 'John McEnroe', 'Jimmy Connors', 'Björn Borg'],
    answer: 2,
    explanation:
      'He won on grass at Forest Hills in 1974, on clay there in 1976 and on the new hard courts at Flushing Meadows in 1978. He added two more titles in 1982 and 1983.',
    imageId: 'us-venue-131',
  },
  {
    id: 'usopen-04',
    question: 'In 1973, the US Open became the first Grand Slam tournament to do what?',
    options: ['Install a retractable roof', 'Pay men and women equal prize money', 'Allow professionals to enter', 'Ban wooden rackets'],
    answer: 1,
    explanation:
      'Billie Jean King pushed for the change after earning far less than the men\'s champion in 1972. Later in 1973 she beat Bobby Riggs at the Houston Astrodome.',
    imageId: 'us-venue-408',
  },
  {
    id: 'usopen-05',
    question: 'In which year did Arthur Ashe Stadium open as the US Open\'s main court?',
    options: ['1997', '1993', '2001', '1995'],
    answer: 0,
    explanation:
      'Built with more than 22,000 seats, it replaced Louis Armstrong Stadium as the center court at Flushing Meadows.',
    imageId: 's102',
  },
  {
    id: 'usopen-06',
    question: 'In 2006, the USTA National Tennis Center at Flushing Meadows was renamed in honor of whom?',
    options: ['Chris Evert', 'Althea Gibson', 'Billie Jean King', 'Martina Navratilova'],
    answer: 2,
    explanation:
      'King won the U.S. singles title four times and founded the Women\'s Tennis Association in 1973.',
    imageId: 's104',
  },
  {
    id: 'usopen-07',
    question: 'In 1979, who became the youngest US Open singles champion, at 16?',
    options: ['Andrea Jaeger', 'Tracy Austin', 'Pam Shriver', 'Monica Seles'],
    answer: 1,
    explanation:
      'She beat Chris Evert in the final, ending Evert\'s run of four straight US Open titles.',
    imageId: 's101',
  },
  {
    id: 'usopen-08',
    question: 'Pete Sampras won the 1990 US Open at 19, the youngest men\'s champion. Whom did he beat in the final?',
    options: ['Ivan Lendl', 'John McEnroe', 'Boris Becker', 'Andre Agassi'],
    answer: 3,
    explanation:
      'He knocked out Lendl and McEnroe on the way and then won the final in straight sets.',
    imageId: 's105',
  },
  {
    id: 'usopen-09',
    question: 'Louis Armstrong Stadium, the US Open\'s main court from 1978 to 1996, was first built for what?',
    options: ['The 1939 World\'s Fair', 'The 1964 World\'s Fair', 'The 1932 Olympics', 'A minor-league ballpark'],
    answer: 1,
    explanation:
      'It opened as the Singer Bowl in Flushing Meadows Park and was later rebuilt for tennis and named after the jazz great, who had lived nearby in Queens.',
    imageId: 's103',
  },
  {
    id: 'usopen-10',
    question: 'Serena Williams won her first Grand Slam singles title at the 1999 US Open. Whom did she beat in the final?',
    options: ['Martina Hingis', 'Lindsay Davenport', 'Venus Williams', 'Monica Seles'],
    answer: 0,
    explanation:
      'She was 17, and became the first Black woman to win a Grand Slam singles title since Althea Gibson in 1958.',
    imageId: '9',
  },
];

export default questions;
