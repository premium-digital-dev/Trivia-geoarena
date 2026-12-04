import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'names-01',
    question: 'The Lakers\' name comes from the team\'s original home in which state?',
    options: ['Michigan', 'Minnesota', 'Wisconsin', 'Ohio'],
    answer: 1,
    explanation:
      'Minnesota is the "Land of 10,000 Lakes". The Minneapolis Lakers won five titles before moving to Los Angeles in 1960.',
    imageId: 'us-venue-078',
  },
  {
    id: 'names-02',
    question: 'The Utah Jazz kept the name they were given in which city where they started?',
    options: ['Memphis', 'Kansas City', 'New Orleans', 'Chicago'],
    answer: 2,
    explanation:
      'The team was founded in 1974 in the birthplace of jazz and moved to Salt Lake City in 1979.',
    imageId: 'us-venue-077',
  },
  {
    id: 'names-03',
    question: 'The Dodgers\' name began in Brooklyn as a nickname for whom?',
    options: ['Pedestrians dodging streetcars', 'Men dodging the draft', 'Fans sneaking in without tickets', 'Sailors dodging shore patrol'],
    answer: 0,
    explanation:
      'Brooklyn was crisscrossed by trolley lines. The club was also called the Bridegrooms and the Robins, after manager Wilbert Robinson.',
    imageId: 'us-story-209',
  },
  {
    id: 'names-04',
    question: 'The Green Bay Packers were named after a company in which industry?',
    options: ['Paper making', 'Cheese making', 'Shipping', 'Meatpacking'],
    answer: 3,
    explanation:
      'In 1919 Curly Lambeau got his employer, the Indian Packing Company, to pay for the team\'s uniforms.',
    imageId: 'us-venue-026',
  },
  {
    id: 'names-05',
    question: 'The Boston Celtics\' name nods to the city\'s large population of which heritage?',
    options: ['Irish', 'Italian', 'German', 'Polish'],
    answer: 0,
    explanation:
      'Owner Walter Brown chose the name in 1946, also reviving the name of the famous Original Celtics barnstorming team from New York.',
    imageId: 'us-venue-059',
  },
  {
    id: 'names-06',
    question: 'The San Francisco 49ers are named after prospectors from which event?',
    options: ['Klondike Gold Rush', 'Pikes Peak Gold Rush', 'California Gold Rush', 'Black Hills Gold Rush'],
    answer: 2,
    explanation:
      'The fortune-seekers flooded into San Francisco in 1849. The team was founded in 1946 in the All-America Football Conference.',
    imageId: 'us-venue-012',
  },
  {
    id: 'names-07',
    question: 'The Phillie Phanatic, the Phillies\' big green mascot, made its debut in which year?',
    options: ['1971', '1978', '1984', '1990'],
    answer: 1,
    explanation:
      'It first appeared at Veterans Stadium. It was designed by Bonnie Erickson, who had helped create Muppet characters such as Miss Piggy.',
    imageId: 'us-venue-407',
  },
  {
    id: 'names-08',
    question: 'The San Diego Chicken first appeared in 1974 as a promotion for what?',
    options: ['A fast-food chain', 'A newspaper', 'A car dealer', 'A radio station'],
    answer: 3,
    explanation:
      'Ted Giannoulas wore the suit for San Diego\'s KGB radio and became a fixture at Padres games before taking the act on the road.',
    imageId: 'us-story-205',
  },
  {
    id: 'names-09',
    question: 'The Detroit Pistons were named for owner Fred Zollner\'s piston company in which city?',
    options: ['Toledo', 'Flint', 'Fort Wayne', 'Dayton'],
    answer: 2,
    explanation:
      'The Fort Wayne Zollner Pistons moved to Detroit in 1957, a city that suited the name even better.',
    imageId: 'us-venue-069',
  },
  {
    id: 'names-10',
    question: 'Before they became the Yankees, New York\'s American League club was known as what?',
    options: ['Knickerbockers', 'Metropolitans', 'Highlanders', 'Gothams'],
    answer: 2,
    explanation:
      'They played at Hilltop Park, one of the highest points in Manhattan. The Yankees name became official in 1913.',
    imageId: 'us-athlete-118',
  },
];

export default questions;
