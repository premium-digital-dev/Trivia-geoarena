import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'gymn-01',
    question: 'When Nadia Comaneci scored her first perfect 10 at the 1976 Montreal Olympics, what did the scoreboard show?',
    options: ['10.0', '0.00', '1.00', '9.99'],
    answer: 2,
    explanation:
      'The scoreboard had room for only three digits because a perfect score was thought impossible. The 14-year-old earned seven perfect 10s at those Games.',
    imageId: 'e29',
  },
  {
    id: 'gymn-02',
    question: 'How many gold medals did 17-year-old Olga Korbut win at the 1972 Munich Olympics?',
    options: ['Three', 'One', 'Two', 'Four'],
    answer: 0,
    explanation:
      'She won the team event, balance beam and floor exercise, plus a silver on the uneven bars, and became a worldwide star.',
    imageId: 'a9',
  },
  {
    id: 'gymn-03',
    question: 'Mary Lou Retton clinched the 1984 Olympic all-around title with a perfect 10 on which apparatus?',
    options: ['Floor exercise', 'Balance beam', 'Uneven bars', 'Vault'],
    answer: 3,
    explanation:
      'It was her final rotation, and the 10 let her edge Romania\'s Ecaterina Szabo by just 0.05 points.',
    imageId: 'us-story-221',
  },
  {
    id: 'gymn-04',
    question: 'Who carried an injured Kerri Strug to the medal podium at the 1996 Atlanta Olympics?',
    options: ['Márta Károlyi', 'Steve Nunno', 'Béla Károlyi', 'Bart Conner'],
    answer: 2,
    explanation:
      'Strug had landed her second vault on a badly hurt left ankle, and the U.S. women won their first Olympic team gold.',
    imageId: 'us-venue-014',
  },
  {
    id: 'gymn-05',
    question: 'What nickname was given to the U.S. women\'s team that won Olympic gold in 1996?',
    options: ['The Fierce Five', 'The Final Five', 'The Golden Girls', 'The Magnificent Seven'],
    answer: 3,
    explanation:
      'Later U.S. teams followed the naming habit: the Fierce Five won gold in London in 2012 and the Final Five in Rio in 2016.',
    imageId: 'us-venue-073',
  },
  {
    id: 'gymn-06',
    question: 'At the 2016 Rio Olympics, Simone Biles won four golds and a bronze on which apparatus?',
    options: ['Uneven bars', 'Balance beam', 'Vault', 'Floor exercise'],
    answer: 1,
    explanation:
      'Her golds came in the team event, the all-around, vault and floor. A wobble that forced her to grab the beam left her with bronze there.',
    imageId: 's106',
  },
  {
    id: 'gymn-07',
    question: 'Bart Conner, a gold medalist at the 1984 Los Angeles Olympics, later married which Olympic champion?',
    options: ['Olga Korbut', 'Nadia Comaneci', 'Mary Lou Retton', 'Nellie Kim'],
    answer: 1,
    explanation:
      'Conner won the parallel bars as the U.S. men also took the team title in 1984. He and Comaneci married in Bucharest in 1996.',
    imageId: 'us-athlete-108',
  },
  {
    id: 'gymn-08',
    question: 'Larisa Latynina\'s record of 18 Olympic medals stood until which athlete passed it in 2012?',
    options: ['Carl Lewis', 'Paavo Nurmi', 'Nikolai Andrianov', 'Michael Phelps'],
    answer: 3,
    explanation:
      'The Soviet gymnast won nine of her medals in gold across the 1956, 1960 and 1964 Games, starting in Melbourne.',
    imageId: '10',
  },
  {
    id: 'gymn-09',
    question: 'At the 2012 London Olympics, who became the first African American gymnast to win the all-around title?',
    options: ['Gabby Douglas', 'Aly Raisman', 'Dominique Dawes', 'Jordyn Wieber'],
    answer: 0,
    explanation:
      'Douglas also won team gold that week, and she added a second team gold with the U.S. in Rio four years later.',
    imageId: 'a4',
  },
  {
    id: 'gymn-10',
    question: 'At the 1980 Moscow Olympics, which Soviet gymnast won a medal in all eight events he entered?',
    options: ['Nikolai Andrianov', 'Alexander Dityatin', 'Dmitry Bilozerchev', 'Vitaly Scherbo'],
    answer: 1,
    explanation:
      'He took three golds, four silvers and a bronze, and his perfect 10 on the rings was the first by a male gymnast at the Olympics.',
    imageId: 'e17',
  },
];

export default questions;
