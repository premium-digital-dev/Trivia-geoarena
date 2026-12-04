import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'first-01',
    question: 'In 1935, Cincinnati\'s Crosley Field hosted a major-league first. What was it?',
    options: ['The first All-Star Game', 'The first night game', 'The first televised game', 'The first game on artificial turf'],
    answer: 1,
    explanation:
      'On May 24, 1935, President Franklin Roosevelt pressed a button in Washington that switched on the lights for the Reds and Phillies. Night baseball soon spread across the majors.',
    imageId: 'us-venue-404',
  },
  {
    id: 'first-02',
    question: 'The Boston Marathon is the oldest annual marathon in the world. When was it first run?',
    options: ['1897', '1908', '1924', '1946'],
    answer: 0,
    explanation:
      'Fifteen runners started the first Boston Marathon on April 19, 1897, inspired by the marathon at the first modern Olympics in Athens the year before.',
    imageId: 'us-athlete-119',
  },
  {
    id: 'first-03',
    question: 'In which year was the first Indianapolis 500 run?',
    options: ['1903', '1909', '1911', '1927'],
    answer: 2,
    explanation:
      'The Speedway opened in 1909 and held the first 500-mile race on Memorial Day 1911. Ray Harroun won it at an average of about 75 mph.',
    imageId: 'us-venue-109',
  },
  {
    id: 'first-04',
    question: 'Churchill Downs in Louisville hosted the first Kentucky Derby in which year?',
    options: ['1859', '1875', '1890', '1903'],
    answer: 1,
    explanation:
      'Aristides won the first Derby in 1875. It has been run every year since, which makes it the longest continuously held sporting event in the United States.',
    imageId: 'us-venue-119',
  },
  {
    id: 'first-05',
    question: 'Newport Casino in Rhode Island hosted the first U.S. national tennis championships in which year?',
    options: ['1874', '1900', '1915', '1881'],
    answer: 3,
    explanation:
      'The championships that became the US Open started on Newport\'s grass courts in 1881. The Casino is now home to the International Tennis Hall of Fame.',
    imageId: 'us-athlete-102',
  },
  {
    id: 'first-06',
    question: 'The league that became the NFL was founded in Canton, Ohio, in which year?',
    options: ['1902', '1920', '1933', '1946'],
    answer: 1,
    explanation:
      'The American Professional Football Association was formed at a Canton car dealership in 1920 and renamed the National Football League in 1922. That is why the Hall of Fame is in Canton.',
    imageId: 'us-story-219',
  },
  {
    id: 'first-07',
    question: 'Squaw Valley in California hosted the Winter Olympics in which year?',
    options: ['1932', '1980', '1960', '2002'],
    answer: 2,
    explanation:
      'The 1960 Games were the first Winter Olympics shown live on American television and the first to tally results by computer.',
    imageId: 'us-story-003',
  },
  {
    id: 'first-08',
    question: 'Francis Field in St. Louis hosted the first Olympic Games held in the United States. In which year?',
    options: ['1896', '1904', '1932', '1984'],
    answer: 1,
    explanation:
      'The 1904 Games were held alongside the World\'s Fair. They were also the first Olympics to give gold, silver and bronze medals for first, second and third.',
    imageId: 'us-story-227',
  },
  {
    id: 'first-09',
    question: 'Harvard Stadium, opened in 1903, was the first large American stadium built from what?',
    options: ['Steel', 'Brick', 'Timber', 'Reinforced concrete'],
    answer: 3,
    explanation:
      'Its concrete horseshoe proved the material could hold a big crowd. Its narrow field is also one reason football legalized the forward pass instead of widening the field.',
    imageId: 'us-story-236',
  },
  {
    id: 'first-10',
    question: 'In August 1965, Shea Stadium hosted one of the first big stadium rock concerts. Which band played?',
    options: ['The Beatles', 'The Rolling Stones', 'The Beach Boys', 'The Who'],
    answer: 0,
    explanation:
      'About 55,000 fans screamed so loudly that the Beatles could barely hear themselves play. The show set a record for a concert crowd at the time.',
    imageId: 'us-story-008',
  },
];

export default questions;
