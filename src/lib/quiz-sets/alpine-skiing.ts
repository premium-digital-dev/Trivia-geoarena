import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'ski-01',
    question: 'Toni Sailer swept all three men\'s alpine events at the 1956 Winter Olympics. Where were those Games held?',
    options: ['St. Moritz', 'Cortina d\'Ampezzo', 'Oslo', 'Innsbruck'],
    answer: 1,
    explanation:
      'The 20-year-old Austrian from Kitzbuhel won the giant slalom by more than six seconds, a huge margin in ski racing.',
    imageId: 'us-out-009',
  },
  {
    id: 'ski-02',
    question: 'Jean-Claude Killy won all three men\'s alpine events at the 1968 Winter Olympics in his home country. Which city hosted them?',
    options: ['Chamonix', 'Albertville', 'Grenoble', 'Sapporo'],
    answer: 2,
    explanation:
      'His slalom gold was confirmed only after Austria\'s Karl Schranz, who had been granted a rerun, was disqualified for missing a gate on his first try.',
    imageId: 'us-story-003',
  },
  {
    id: 'ski-03',
    question: 'Franz Klammer won the 1976 Olympic downhill on home snow in Austria. Which city hosted those Games?',
    options: ['Kitzbuhel', 'Innsbruck', 'Salzburg', 'Schladming'],
    answer: 1,
    explanation:
      'He beat defending champion Bernhard Russi of Switzerland by about a third of a second on the Patscherkofel course.',
    imageId: 'us-out-015',
  },
  {
    id: 'ski-04',
    question: 'At Lake Placid in 1980, American Phil Mahre won slalom silver behind which Swedish great?',
    options: ['Stig Strand', 'Jonas Nilsson', 'Ingemar Stenmark', 'Thomas Fogdo'],
    answer: 2,
    explanation:
      'Stenmark won the giant slalom there too. Four years later at Sarajevo, Mahre took slalom gold with his twin brother Steve in second.',
    imageId: '21',
  },
  {
    id: 'ski-05',
    question: 'Days after his famous downhill crash at Nagano in 1998, Hermann Maier won gold in the giant slalom and which other event?',
    options: ['Downhill', 'Slalom', 'Combined', 'Super-G'],
    answer: 3,
    explanation:
      'The Austrian flew off the course and through the safety netting in the downhill but walked away bruised. Fans called him the "Herminator".',
    imageId: 'us-out-014',
  },
  {
    id: 'ski-06',
    question: 'At Salt Lake City in 2002, Bode Miller won silver in the giant slalom and which other event?',
    options: ['Combined', 'Downhill', 'Super-G', 'Slalom'],
    answer: 0,
    explanation:
      'They were his first Olympic medals. Miller went on to win the overall World Cup title in 2005 and 2008.',
    imageId: 'us-story-229',
  },
  {
    id: 'ski-07',
    question: 'Lindsey Vonn became the first American woman to win the Olympic downhill at which Games?',
    options: ['Turin 2006', 'Salt Lake City 2002', 'Sochi 2014', 'Vancouver 2010'],
    answer: 3,
    explanation:
      'Teammate Julia Mancuso took silver. Vonn grew up in Minnesota and learned to race at Buck Hill, south of Minneapolis.',
    imageId: 'us-venue-086',
  },
  {
    id: 'ski-08',
    question: 'Which 21-year-old American won the men\'s combined at the 2006 Turin Olympics?',
    options: ['Bode Miller', 'Daron Rahlves', 'Ted Ligety', 'Steven Nyman'],
    answer: 2,
    explanation:
      'It was a surprise win for the young racer from Park City, Utah. He added giant slalom gold at Sochi in 2014.',
    imageId: 's42',
  },
  {
    id: 'ski-09',
    question: 'Janica Kostelic won three golds and a silver at the 2002 Salt Lake City Games. Which country did she ski for?',
    options: ['Slovenia', 'Croatia', 'Austria', 'Sweden'],
    answer: 1,
    explanation:
      'Her golds came in the slalom, giant slalom and combined, with silver in the super-G. She was the first woman to win four alpine medals at one Winter Games.',
    imageId: 'us-venue-077',
  },
  {
    id: 'ski-10',
    question: 'Which Swiss skier won the men\'s downhill at the 2022 Beijing Olympics?',
    options: ['Marco Odermatt', 'Didier Cuche', 'Carlo Janka', 'Beat Feuz'],
    answer: 3,
    explanation:
      'It was the long-awaited Olympic title for a racer who had won the World Cup downhill crown four times. Teammate Marco Odermatt won the giant slalom at the same Games.',
    imageId: 'e26',
  },
];

export default questions;
