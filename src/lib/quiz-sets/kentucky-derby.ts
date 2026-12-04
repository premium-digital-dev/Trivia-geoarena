import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'derby-01',
    question: 'Which jockey rode Aristides to victory in the first Kentucky Derby in 1875?',
    options: ['Isaac Murphy', 'Oliver Lewis', 'Jimmy Winkfield', 'Willie Simms'],
    answer: 1,
    explanation:
      'Thirteen of the 15 jockeys in that first race were African American. Isaac Murphy later won the Derby three times.',
    imageId: 'us-venue-119',
  },
  {
    id: 'derby-02',
    question: 'Secretariat set the Kentucky Derby record in 1973. What was his winning time?',
    options: ['1:58 4/5', '2:00 flat', '2:01 1/5', '1:59 2/5'],
    answer: 3,
    explanation:
      'He ran each quarter-mile faster than the one before, and the record still stands. Runner-up Sham is also thought to have run the distance in under two minutes, though only the winning time was officially recorded.',
    imageId: 'us-venue-123',
  },
  {
    id: 'derby-03',
    question: 'Bill Shoemaker lost the 1957 Derby aboard Gallant Man after making what famous mistake?',
    options: ['He dropped his whip', 'He took the wrong path on the turn', 'He misjudged the finish line and stood up early', 'He weighed in overweight'],
    answer: 2,
    explanation:
      'Shoemaker briefly rose in the stirrups at the sixteenth pole, and Iron Liege held on to win by a nose. Gallant Man went on to win the Belmont Stakes.',
    imageId: 'us-venue-121',
  },
  {
    id: 'derby-04',
    question: 'In 1986, Bill Shoemaker became the oldest jockey to win the Derby, aboard Ferdinand. How old was he?',
    options: ['49', '51', '54', '57'],
    answer: 2,
    explanation:
      'It was the fourth and last Derby win of his career, after Swaps in 1955, Tomy Lee in 1959 and Lucky Debonair in 1965.',
    imageId: 'us-venue-124',
  },
  {
    id: 'derby-05',
    question: 'Unbeaten Barbaro won the 2006 Kentucky Derby by how many lengths?',
    options: ['6 1/2', '4', '2 1/2', '9'],
    answer: 0,
    explanation:
      'It was the widest winning margin in the race since 1946. Two weeks later he shattered his right hind leg just after the start of the Preakness.',
    imageId: 'us-venue-122',
  },
  {
    id: 'derby-06',
    question: 'Who wrote "My Old Kentucky Home", sung as the horses walk onto the track before the Derby?',
    options: ['Francis Scott Key', 'John Philip Sousa', 'Irving Berlin', 'Stephen Foster'],
    answer: 3,
    explanation:
      'Foster, born in what is now Pittsburgh in 1826, published the song in 1853. It became Kentucky\'s official state song in 1928.',
    imageId: 'us-venue-043',
  },
  {
    id: 'derby-07',
    question: 'Which Lexington farm holds the record for most Kentucky Derby wins by an owner, with eight?',
    options: ['Claiborne Farm', 'Calumet Farm', 'Greentree Stable', 'Meadow Stable'],
    answer: 1,
    explanation:
      'Its devil\'s red and blue silks were carried by Whirlaway in 1941 and Citation in 1948, who both went on to win the Triple Crown.',
    imageId: 'us-story-212',
  },
  {
    id: 'derby-08',
    question: 'Which 1913 winner paid the longest odds in Derby history, at about 91-1?',
    options: ['Donerail', 'Mine That Bird', 'Rich Strike', 'Country House'],
    answer: 0,
    explanation:
      'Rich Strike came closest in 2022, winning at 80-1 after getting into the field only when another horse was scratched the day before.',
    imageId: 'us-story-228',
  },
  {
    id: 'derby-09',
    question: 'In 1970, Diane Crump became the first woman to do what at the Kentucky Derby?',
    options: ['Train the winner', 'Ride in the race', 'Own the winner', 'Call the race on radio'],
    answer: 1,
    explanation:
      'She rode a horse named Fathom. A year earlier, at Hialeah Park in Florida, she had become the first woman to ride in a parimutuel race in the United States.',
    imageId: 'us-venue-007',
  },
  {
    id: 'derby-10',
    question: 'What is draped over the Kentucky Derby winner after the race?',
    options: ['A blanket of white carnations', 'A wreath of lilies', 'A garland of red roses', 'A blanket of black-eyed Susans'],
    answer: 2,
    explanation:
      'That is why the race is called the Run for the Roses, a phrase credited to sportswriter Bill Corum. Black-eyed Susans belong to the Preakness in Baltimore.',
    imageId: 'us-venue-048',
  },
];

export default questions;
