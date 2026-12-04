import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'wwc-01',
    question: 'Which country hosted the first FIFA Women\'s World Cup in 1991?',
    options: ['Sweden', 'China', 'United States', 'Norway'],
    answer: 1,
    explanation:
      'The U.S. beat Norway 2-1 in the final in Guangzhou. Michelle Akers scored both American goals.',
    imageId: 'e26',
  },
  {
    id: 'wwc-02',
    question: 'Who scored the winning penalty for the U.S. in the 1999 final at the Rose Bowl?',
    options: ['Mia Hamm', 'Julie Foudy', 'Kristine Lilly', 'Brandi Chastain'],
    answer: 3,
    explanation:
      'The final ended 0-0 after extra time and the U.S. won the shootout 5-4. More than 90,000 fans watched, a record for a women\'s sporting event at the time.',
    imageId: '32',
  },
  {
    id: 'wwc-03',
    question: 'Goalkeeper Briana Scurry saved a penalty in the 1999 final shootout against which country?',
    options: ['Norway', 'Brazil', 'China', 'Germany'],
    answer: 2,
    explanation:
      'Scurry stopped Liu Ying\'s kick, the only miss of the shootout. The Americans had beaten Brazil in the semi-final at Stanford Stadium.',
    imageId: 'us-athlete-106',
  },
  {
    id: 'wwc-04',
    question: 'Which country won the 1995 Women\'s World Cup in Sweden?',
    options: ['Norway', 'Germany', 'United States', 'China'],
    answer: 0,
    explanation:
      'Norway beat Germany 2-0 in the final at Rasunda Stadium near Stockholm. They had knocked out the holders, the U.S., in the semi-finals.',
    imageId: 'a15',
  },
  {
    id: 'wwc-05',
    question: 'Germany won its first Women\'s World Cup in 2003. Which country hosted that tournament?',
    options: ['China', 'Sweden', 'Canada', 'United States'],
    answer: 3,
    explanation:
      'The tournament was moved from China at short notice because of the SARS outbreak. Nia Kunzer\'s golden goal beat Sweden in the final in Carson, California.',
    imageId: 's110',
  },
  {
    id: 'wwc-06',
    question: 'Germany retained the title in 2007 without conceding a goal all tournament. Who did they beat 2-0 in the final?',
    options: ['Norway', 'Brazil', 'United States', 'Sweden'],
    answer: 1,
    explanation:
      'The final was played in Shanghai. German goalkeeper Nadine Angerer saved a penalty from Marta.',
    imageId: '6',
  },
  {
    id: 'wwc-07',
    question: 'Japan won the 2011 Women\'s World Cup in Germany by beating which team on penalties in the final?',
    options: ['Sweden', 'Brazil', 'Germany', 'United States'],
    answer: 3,
    explanation:
      'The final in Frankfurt finished 2-2 after extra time, with captain Homare Sawa scoring a late equalizer. Sawa also won the Golden Ball and Golden Boot.',
    imageId: 's27',
  },
  {
    id: 'wwc-08',
    question: 'Carli Lloyd scored a hat-trick inside the first 16 minutes of the 2015 final. Which country did the U.S. beat?',
    options: ['Japan', 'England', 'Germany', 'France'],
    answer: 0,
    explanation:
      'The U.S. won 5-2 in Vancouver, and Lloyd\'s third goal was struck from the halfway line. It was a rematch of the 2011 final.',
    imageId: 'us-venue-011',
  },
  {
    id: 'wwc-09',
    question: 'Which Brazilian forward became the Women\'s World Cup\'s all-time top scorer with her 17th goal in 2019?',
    options: ['Formiga', 'Cristiane', 'Marta', 'Sissi'],
    answer: 2,
    explanation:
      'She scored it from the penalty spot against Italy. That also took her past Miroslav Klose\'s 16 goals, the record at the men\'s World Cup.',
    imageId: '7',
  },
  {
    id: 'wwc-10',
    question: 'The U.S. won the 2019 final in Lyon by beating which country 2-0?',
    options: ['Sweden', 'Netherlands', 'England', 'France'],
    answer: 1,
    explanation:
      'Megan Rapinoe scored from the penalty spot and Rose Lavelle added the second. Rapinoe won both the Golden Ball and the Golden Boot.',
    imageId: 's11',
  },
];

export default questions;
