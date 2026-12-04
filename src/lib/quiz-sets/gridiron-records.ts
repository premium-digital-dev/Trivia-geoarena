import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'gridrec-01',
    question: 'In 1984, Eric Dickerson ran for a single-season record 2,105 yards. Which team did he play for?',
    options: ['Los Angeles Rams', 'Indianapolis Colts', 'Los Angeles Raiders', 'Atlanta Falcons'],
    answer: 0,
    explanation:
      'He broke O.J. Simpson\'s mark of 2,003 yards from 1973. The Rams played their home games at Anaheim Stadium at the time.',
    imageId: 'us-venue-047',
  },
  {
    id: 'gridrec-02',
    question: 'In 1970, Tom Dempsey, born without toes on his kicking foot, booted a record field goal. How long was it?',
    options: ['58 yards', '60 yards', '63 yards', '65 yards'],
    answer: 2,
    explanation:
      'His kick on the final play gave the Saints a 19-17 win over Detroit at Tulane Stadium. Nobody beat it until Matt Prater made a 64-yarder in Denver in 2013.',
    imageId: 'us-story-207',
  },
  {
    id: 'gridrec-03',
    question: 'Walter Payton set a single-game rushing record of 275 yards against Minnesota in 1977 while suffering from what?',
    options: ['A broken hand', 'The flu', 'A sprained ankle', 'Cracked ribs'],
    answer: 1,
    explanation:
      'He ran for those yards at Soldier Field on November 20, 1977. The record stood until Corey Dillon gained 278 for Cincinnati in 2000.',
    imageId: 'us-venue-019',
  },
  {
    id: 'gridrec-04',
    question: 'In 2002, Emmitt Smith became the career rushing leader. Whose record did he break?',
    options: ['Jim Brown', 'Barry Sanders', 'Eric Dickerson', 'Walter Payton'],
    answer: 3,
    explanation:
      'He passed the old mark of 16,726 yards at Texas Stadium in October 2002. Smith retired after the 2004 season with 18,355 rushing yards.',
    imageId: 'us-venue-410',
  },
  {
    id: 'gridrec-05',
    question: 'Jerry Rice holds the pro football record for career touchdown catches. How many did he make?',
    options: ['197', '175', '156', '208'],
    answer: 0,
    explanation:
      'He also retired with the record for receiving yards, 22,895. Most of his career was spent with the San Francisco 49ers at Candlestick Park.',
    imageId: 'us-story-006',
  },
  {
    id: 'gridrec-06',
    question: 'In 2007, San Diego\'s Antonio Cromartie scored on a 109-yard play, the longest possible. What did he return?',
    options: ['A kickoff', 'An interception', 'A missed field goal', 'A punt'],
    answer: 2,
    explanation:
      'He caught the short kick at the back of his own end zone in Minnesota. On the same afternoon, Vikings rookie Adrian Peterson ran for a single-game record 296 yards.',
    imageId: 'us-story-205',
  },
  {
    id: 'gridrec-07',
    question: 'Barry Sanders set the major-college single-season rushing record of 2,628 yards in 1988. Which school did he play for?',
    options: ['Oklahoma', 'Oklahoma State', 'Kansas State', 'Texas Tech'],
    answer: 1,
    explanation:
      'He gained those yards in 11 regular-season games and won the Heisman Trophy. He left school early and went to the Detroit Lions with the third pick of the 1989 draft.',
    imageId: 'us-venue-259',
  },
  {
    id: 'gridrec-08',
    question: 'In 1951, Norm Van Brocklin of the Rams set a single-game passing record. How many yards did he throw for?',
    options: ['503', '527', '571', '554'],
    answer: 3,
    explanation:
      'He did it against the New York Yanks on September 28, 1951. Warren Moon threw for 527 yards in 1990 but still fell short of the mark.',
    imageId: 's110',
  },
  {
    id: 'gridrec-09',
    question: 'Tony Dorsett\'s record 99-yard run in January 1983 came while Dallas had how many players on the field?',
    options: ['10', '11', '12', '9'],
    answer: 0,
    explanation:
      'Fullback Ron Springs had left the field by mistake, so Dorsett ran it with ten men on a Monday night in Minnesota. A run from scrimmage can never be longer than 99 yards.',
    imageId: 'us-venue-022',
  },
  {
    id: 'gridrec-10',
    question: 'In 1916, Georgia Tech beat Cumberland by the most lopsided score in college football history. What was it?',
    options: ['156-0', '189-0', '222-0', '206-0'],
    answer: 2,
    explanation:
      'Cumberland had dropped football but had to field a team to avoid a forfeit fee. Tech\'s coach was John Heisman, whose name later went on college football\'s most famous trophy.',
    imageId: 'us-venue-014',
  },
];

export default questions;
