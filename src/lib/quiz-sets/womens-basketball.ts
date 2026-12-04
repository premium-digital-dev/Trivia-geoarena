import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'wbb-01',
    question: 'The WNBA tipped off in 1997. Which team won its first four championships?',
    options: ['Los Angeles Sparks', 'Houston Comets', 'New York Liberty', 'Sacramento Monarchs'],
    answer: 1,
    explanation:
      'Cynthia Cooper was Finals MVP in each of those four seasons, from 1997 to 2000.',
    imageId: 'us-venue-076',
  },
  {
    id: 'wbb-02',
    question: 'In 2002, who became the first player to dunk in a WNBA game?',
    options: ['Sheryl Swoopes', 'Tamika Catchings', 'Lauren Jackson', 'Lisa Leslie'],
    answer: 3,
    explanation:
      'The Sparks center did it against the Miami Sol in Los Angeles, a year after leading the Sparks to their first title.',
    imageId: 'us-venue-058',
  },
  {
    id: 'wbb-03',
    question: 'Cheryl Miller led which school to NCAA titles in 1983 and 1984?',
    options: ['USC', 'UCLA', 'Long Beach State', 'Old Dominion'],
    answer: 0,
    explanation:
      'In high school at Riverside Poly she once scored 105 points in a game, and she later coached the Phoenix Mercury.',
    imageId: 'us-athlete-108',
  },
  {
    id: 'wbb-04',
    question: 'Pat Summitt, a player on the 1976 Olympic team, coached the U.S. women to their first Olympic gold in which year?',
    options: ['1980', '1988', '1984', '1992'],
    answer: 2,
    explanation:
      'The Americans won on home soil at the Los Angeles Games, and Summitt went on to win eight NCAA titles at Tennessee.',
    imageId: 'us-story-020',
  },
  {
    id: 'wbb-05',
    question: 'Which team ended UConn\'s 111-game winning streak in the 2017 Final Four?',
    options: ['South Carolina', 'Notre Dame', 'Mississippi State', 'Baylor'],
    answer: 2,
    explanation:
      'Morgan William hit a buzzer-beater in overtime in Dallas to win it 66-64.',
    imageId: 'us-venue-063',
  },
  {
    id: 'wbb-06',
    question: 'UConn finished 35-0 for its first NCAA title in 1995. Whom did the Huskies beat in the final?',
    options: ['Tennessee', 'Stanford', 'Georgia', 'Louisiana Tech'],
    answer: 0,
    explanation:
      'Rebecca Lobo starred in the 70-64 win in Minneapolis, which launched the rivalry between Geno Auriemma and Pat Summitt.',
    imageId: 'us-venue-078',
  },
  {
    id: 'wbb-07',
    question: 'Which school won the first NCAA women\'s basketball tournament in 1982?',
    options: ['Cheyney State', 'Old Dominion', 'Tennessee', 'Louisiana Tech'],
    answer: 3,
    explanation:
      'The Lady Techsters beat Cheyney State 76-62 in the final in Norfolk, Virginia, as the NCAA took over women\'s college sports from the AIAW.',
    imageId: 'us-story-240',
  },
  {
    id: 'wbb-08',
    question: 'Which small Catholic women\'s college in Pennsylvania won the first three AIAW national titles, from 1972 to 1974?',
    options: ['Delta State', 'Immaculata', 'Wayland Baptist', 'Old Dominion'],
    answer: 1,
    explanation:
      'In 1975 the Mighty Macs played Queens College in the first women\'s college game at Madison Square Garden.',
    imageId: 'us-venue-057',
  },
  {
    id: 'wbb-09',
    question: 'Diana Taurasi retired in 2025 with a record number of Olympic gold medals for a basketball player. How many?',
    options: ['6', '5', '4', '7'],
    answer: 0,
    explanation:
      'She won at every Games from Athens 2004 to Paris 2024, one more gold than her UConn and U.S. teammate Sue Bird.',
    imageId: 'us-venue-066',
  },
  {
    id: 'wbb-10',
    question: 'Texas Tech\'s Sheryl Swoopes set the scoring record for an NCAA championship game, men\'s or women\'s, in 1993. How many points did she score?',
    options: ['39', '44', '47', '52'],
    answer: 2,
    explanation:
      'Texas Tech beat Ohio State 84-82 in Atlanta, and Swoopes later won four straight WNBA titles with the Houston Comets.',
    imageId: 'us-venue-073',
  },
];

export default questions;
