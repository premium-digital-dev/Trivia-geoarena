import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'hosts-01',
    question: 'The 1896 Athens Games were held in a rebuilt ancient stadium made almost entirely of what?',
    options: ['Granite', 'Marble', 'Limestone', 'Brick'],
    answer: 1,
    explanation:
      'The Panathenaic Stadium stands on the site of an ancient racecourse. It returned to the Olympics in 2004 for archery and the marathon finish.',
    imageId: 's108',
  },
  {
    id: 'hosts-02',
    question: 'Besides 1900 and 2024, in which year did Paris host the Summer Olympics?',
    options: ['1924', '1912', '1936', '1948'],
    answer: 0,
    explanation:
      'Those Games, remembered in the film Chariots of Fire, were centred on the stadium at Colombes. Paris became the second city, after London, to host three times.',
    imageId: '2',
  },
  {
    id: 'hosts-03',
    question: 'London has hosted the Summer Olympics three times. When was the first?',
    options: ['1912', '1920', '1908', '1900'],
    answer: 2,
    explanation:
      'London stepped in after Rome withdrew following the 1906 eruption of Vesuvius, and built White City Stadium for the Games. It hosted again in 1948 and 2012.',
    imageId: 'e27',
  },
  {
    id: 'hosts-04',
    question: 'Which Los Angeles stadium was the main venue of both the 1932 and 1984 Olympics?',
    options: ['Rose Bowl', 'Dodger Stadium', 'Hollywood Park', 'Memorial Coliseum'],
    answer: 3,
    explanation:
      'It hosted the opening ceremonies and track and field both times. It is set to stage track and field again when Los Angeles hosts in 2028.',
    imageId: 'us-story-020',
  },
  {
    id: 'hosts-05',
    question: 'Which Olympic tradition began at the 1936 Berlin Games?',
    options: ['The Olympic flag', 'The torch relay from Olympia', 'The athletes\' oath', 'The medal podium'],
    answer: 1,
    explanation:
      'About 3,000 runners carried the flame from Greece to the Olympiastadion. The flag and the oath had both made their debut at Antwerp in 1920.',
    imageId: 'a1',
  },
  {
    id: 'hosts-06',
    question: 'Yoshinori Sakai, the final torchbearer at Tokyo 1964, was born on the day of which event?',
    options: ['The Great Kanto earthquake', 'The attack on Pearl Harbor', 'The atomic bombing of Hiroshima', 'Japan\'s surrender'],
    answer: 2,
    explanation:
      'He was born in Hiroshima Prefecture on August 6, 1945. The 1964 Games were the first Olympics held in Asia.',
    imageId: 'a6',
  },
  {
    id: 'hosts-07',
    question: 'How high above sea level were the 1968 Olympics in Mexico City?',
    options: ['About 1,600 m', 'About 900 m', 'About 3,100 m', 'About 2,240 m'],
    answer: 3,
    explanation:
      'The thin air helped sprinters and jumpers. Jim Hines won the 100 m in 9.95 seconds, the first electronically timed run under 10 seconds.',
    imageId: 's57',
  },
  {
    id: 'hosts-08',
    question: 'What kind of roof covers the stadium and pool at Munich\'s 1972 Olympic Park?',
    options: ['A retractable steel dome', 'A tent-like canopy of acrylic glass', 'A grass-covered roof', 'An inflated fabric bubble'],
    answer: 1,
    explanation:
      'Architect Günter Behnisch designed the park with engineer Frei Otto, who later won the Pritzker Prize.',
    imageId: 'a9',
  },
  {
    id: 'hosts-09',
    question: 'Montreal\'s 1976 Olympic Stadium earned what nickname because of its cost?',
    options: ['The Money Pit', 'The White Elephant', 'The Big Owe', 'The Concrete Bowl'],
    answer: 2,
    explanation:
      'Quebec did not finish paying off the Games\' debt until 2006, 30 years later. The stadium\'s leaning tower was not completed until 1987.',
    imageId: 'e29',
  },
  {
    id: 'hosts-10',
    question: 'Which Swiss firm designed Beijing\'s Bird\'s Nest stadium, working with artist Ai Weiwei?',
    options: ['Zaha Hadid Architects', 'Foster + Partners', 'Populous', 'Herzog & de Meuron'],
    answer: 3,
    explanation:
      'The stadium also hosted the ceremonies of the 2022 Winter Games, making Beijing the first city to host both Summer and Winter Olympics.',
    imageId: 'a3',
  },
];

export default questions;
