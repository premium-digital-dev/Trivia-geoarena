import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'park-01',
    question: 'What is the famous nickname of the tall left-field wall at Boston\'s Fenway Park?',
    options: ['The Pesky Pole', 'The Green Monster', 'The Big Wall', 'The Ivy Curtain'],
    answer: 1,
    explanation:
      'The wall stands about 37 feet high, close to home plate, and still has a scoreboard updated by hand. It was painted green in 1947.',
    imageId: '17',
  },
  {
    id: 'park-02',
    question: 'The brick outfield walls at Chicago\'s Wrigley Field are covered with which plant?',
    options: ['Bougainvillea', 'Honeysuckle', 'Ivy', 'Grapevines'],
    answer: 2,
    explanation:
      'Bill Veeck planted the vines in 1937. A ball that gets stuck in them is a ground-rule double.',
    imageId: 'us-venue-030',
  },
  {
    id: 'park-03',
    question: 'Home runs that land in the bay beyond Oracle Park\'s right-field wall are called Splash Hits. What is that stretch of water nicknamed?',
    options: ['McCovey Cove', 'Mays Bay', 'Bonds Basin', 'Candlestick Cove'],
    answer: 0,
    explanation:
      'It is named after Giants slugger Willie McCovey. On game days kayakers paddle around in it, hoping to fish out a home-run ball.',
    imageId: 'us-venue-039',
  },
  {
    id: 'park-04',
    question: 'What does Kansas City\'s Kauffman Stadium have beyond its outfield fence?',
    options: ['A swimming pool', 'A hill with a flagpole', 'Rooftop bleachers', 'A wall of fountains and waterfalls'],
    answer: 3,
    explanation:
      'The Water Spectacular stretches 322 feet wide and is billed as the largest privately funded fountain in the world.',
    imageId: 'us-venue-033',
  },
  {
    id: 'park-05',
    question: 'Until 2016, Houston\'s downtown ballpark had a steep slope with a flagpole in play in center field. What was it called?',
    options: ['Bagwell Hill', 'Crawford Slope', 'Tal\'s Hill', 'Biggio\'s Bump'],
    answer: 2,
    explanation:
      'It was named after team president Tal Smith, who borrowed the idea from old parks like Crosley Field. It was flattened before the 2017 season.',
    imageId: 'us-venue-038',
  },
  {
    id: 'park-06',
    question: 'What unusual amenity sits beyond the right-center field wall at Phoenix\'s Chase Field?',
    options: ['A bowling alley', 'A swimming pool', 'A carousel', 'A trout stream'],
    answer: 1,
    explanation:
      'The pool and hot tub can be rented by groups during games. The park opened in 1998 as Bank One Ballpark, with a retractable roof against the desert heat.',
    imageId: 'us-venue-042',
  },
  {
    id: 'park-07',
    question: 'The Polo Grounds in New York had famously short foul lines. Roughly how far was the right-field foul pole from home plate?',
    options: ['About 260 feet', 'About 310 feet', 'About 340 feet', 'About 375 feet'],
    answer: 0,
    explanation:
      'The odd bathtub shape left the foul poles close but center field very deep, which gave Willie Mays room for "The Catch" in the 1954 World Series.',
    imageId: 'us-venue-134',
  },
  {
    id: 'park-08',
    question: 'One row of seats in the upper deck at Denver\'s Coors Field is painted purple. What does it mark?',
    options: ['The longest home run hit there', 'The Rockies\' first sellout', 'The highest seats in the park', 'One mile above sea level'],
    answer: 3,
    explanation:
      'The thin air at 5,280 feet helps fly balls carry, so the club stores its baseballs in a humidor to keep them from flying even farther.',
    imageId: 'us-story-217',
  },
  {
    id: 'park-09',
    question: 'What long brick building stands just beyond right field at Baltimore\'s Camden Yards?',
    options: ['A former brewery', 'A train station', 'A B&O Railroad warehouse', 'A textile mill'],
    answer: 2,
    explanation:
      'The warehouse is about 1,000 feet long. Ken Griffey Jr. famously hit it on the fly during the 1993 Home Run Derby.',
    imageId: 'us-venue-048',
  },
  {
    id: 'park-10',
    question: 'Which historic building was built into the left-field corner of San Diego\'s Petco Park?',
    options: ['Hotel del Coronado', 'Santa Fe Depot', 'A Gaslamp Quarter firehouse', 'The Western Metal Supply Co. building'],
    answer: 3,
    explanation:
      'The 1909 brick building was saved when the park was built, and one corner of it serves as the left-field foul pole.',
    imageId: 'us-venue-046',
  },
];

export default questions;
