import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'heisman-01',
    question: 'Who won the first Heisman Trophy, in 1935, as a halfback at the University of Chicago?',
    options: ['Larry Kelley', 'Jay Berwanger', 'Clint Frank', 'Davey O\'Brien'],
    answer: 1,
    explanation:
      'The award was first called the Downtown Athletic Club Trophy and was renamed after John Heisman died in 1936. The winner was also the first pick of the first pro football draft, but he never played in the league.',
    imageId: 'us-venue-019',
  },
  {
    id: 'heisman-02',
    question: 'Archie Griffin is the only player to win the Heisman twice, in 1974 and 1975. Which school did he play for?',
    options: ['Michigan', 'USC', 'Notre Dame', 'Ohio State'],
    answer: 3,
    explanation:
      'The running back started in four straight Rose Bowls with the Buckeyes. He later played eight seasons for the Cincinnati Bengals.',
    imageId: '32',
  },
  {
    id: 'heisman-03',
    question: 'The bronze figure on the Heisman Trophy shows a ball carrier doing what?',
    options: ['Delivering a stiff-arm', 'Diving into the end zone', 'Throwing a pass', 'Spiking the ball'],
    answer: 0,
    explanation:
      'Sculptor Frank Eliscu modeled it in 1934 on Ed Smith, a running back at New York University. The trophy was presented for decades at the Downtown Athletic Club in Manhattan.',
    imageId: 'us-venue-015',
  },
  {
    id: 'heisman-04',
    question: 'In 1961, who became the first Black player to win the Heisman Trophy?',
    options: ['Jim Brown', 'Floyd Little', 'Ernie Davis', 'Mike Garrett'],
    answer: 2,
    explanation:
      'The Syracuse halfback had helped win the 1959 national title, sealed in the Cotton Bowl. He was diagnosed with leukemia before his first pro season and died in 1963 without playing a game for Cleveland.',
    imageId: 'us-athlete-110',
  },
  {
    id: 'heisman-05',
    question: 'In 1997, who became the first mainly defensive player to win the Heisman?',
    options: ['Champ Bailey', 'Charles Woodson', 'Ty Law', 'Peyton Manning'],
    answer: 1,
    explanation:
      'The Michigan cornerback, who also returned punts and caught passes, beat Tennessee\'s Peyton Manning in the voting. Michigan finished unbeaten and shared the national title.',
    imageId: '27',
  },
  {
    id: 'heisman-06',
    question: 'Which 1985 Heisman winner from Auburn went on to play pro football and also make baseball\'s All-Star Game?',
    options: ['Bo Jackson', 'Herschel Walker', 'Tim Brown', 'Doug Flutie'],
    answer: 0,
    explanation:
      'He was MVP of the 1989 All-Star Game for the Kansas City Royals and played his football for the Los Angeles Raiders. A hip injury in a 1991 playoff game ended his football career.',
    imageId: 'us-venue-033',
  },
  {
    id: 'heisman-07',
    question: 'In 2007, Florida\'s Tim Tebow became the first Heisman winner from which class year?',
    options: ['Freshman', 'Fifth-year senior', 'Junior', 'Sophomore'],
    answer: 3,
    explanation:
      'That season he became the first major-college player to both pass and run for 20 or more touchdowns. Until then, every winner had been a junior or senior.',
    imageId: 'us-venue-102',
  },
  {
    id: 'heisman-08',
    question: 'Texas A&M quarterback Johnny Manziel, the first freshman to win the Heisman in 2012, went by what nickname?',
    options: ['Johnny Heisman', 'Johnny Touchdown', 'Johnny Football', 'Johnny Aggie'],
    answer: 2,
    explanation:
      'His signature win that season was an upset of top-ranked Alabama in Tuscaloosa. He was a redshirt freshman, having sat out his first year on campus.',
    imageId: 'us-venue-106',
  },
  {
    id: 'heisman-09',
    question: 'Which Navy quarterback won the 1963 Heisman, then served four years in the Navy before joining the Dallas Cowboys?',
    options: ['Roger Staubach', 'Joe Bellino', 'Pete Dawkins', 'Glenn Davis'],
    answer: 0,
    explanation:
      'He served a tour in Vietnam and reached the Cowboys as a 27-year-old rookie in 1969. Navy\'s Joe Bellino had won the trophy three years earlier.',
    imageId: 'us-story-233',
  },
  {
    id: 'heisman-10',
    question: 'Which 1939 Heisman winner, killed in a Navy training flight in 1943, later had his university\'s stadium named after him?',
    options: ['Tom Harmon', 'Nile Kinnick', 'Davey O\'Brien', 'John Kimbrough'],
    answer: 1,
    explanation:
      'The Iowa halfback played almost every minute of his senior season for the "Ironmen". Iowa renamed its stadium for him in 1972.',
    imageId: 'us-venue-318',
  },
];

export default questions;
