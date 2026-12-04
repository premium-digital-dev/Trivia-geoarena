import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'euro-01',
    question: 'Which two clubs were meeting in the 1985 European Cup final at Brussels\' Heysel Stadium, where 39 fans died?',
    options: ['Liverpool and Juventus', 'Liverpool and Roma', 'Everton and Juventus', 'Manchester United and AC Milan'],
    answer: 0,
    explanation:
      'A wall collapsed after a charge on the terraces before kick-off. English clubs were then banned from European competition for five years.',
    imageId: 'e2',
  },
  {
    id: 'euro-02',
    question: 'Which club came back from 3-0 down at half-time to win the 2005 Champions League final in Istanbul?',
    options: ['AC Milan', 'Chelsea', 'Liverpool', 'Manchester United'],
    answer: 2,
    explanation:
      'Liverpool scored three times in six minutes against AC Milan at the Ataturk Olympic Stadium, then won the shootout.',
    imageId: 'e4',
  },
  {
    id: 'euro-03',
    question: 'In the 1999 Champions League final at Camp Nou, Manchester United scored twice in stoppage time to beat which club?',
    options: ['Juventus', 'Bayern Munich', 'Barcelona', 'Valencia'],
    answer: 1,
    explanation:
      'Teddy Sheringham and Ole Gunnar Solskjaer scored in the space of about two minutes to win it 2-1 and complete a treble.',
    imageId: '3',
  },
  {
    id: 'euro-04',
    question: 'In 1968, Manchester United became the first English club to win the European Cup at Wembley. Who did they beat?',
    options: ['Real Madrid', 'Celtic', 'Ajax', 'Benfica'],
    answer: 3,
    explanation:
      'United won 4-1 after extra time, ten years after the Munich air disaster. Survivors Bobby Charlton and Bill Foulkes both played.',
    imageId: 'e7',
  },
  {
    id: 'euro-05',
    question: 'The first European Cup final was played at the Parc des Princes in 1956. Which club won it?',
    options: ['Real Madrid', 'Stade de Reims', 'AC Milan', 'Benfica'],
    answer: 0,
    explanation:
      'Real Madrid beat Reims 4-3. It was the first of five European Cups in a row for the club, with Alfredo Di Stefano scoring in every final.',
    imageId: 'e14',
  },
  {
    id: 'euro-06',
    question: 'Anfield\'s Kop and many other terraces are named after a hill fought over in which war?',
    options: ['The Crimean War', 'The Anglo-Zulu War', 'The Second Boer War', 'The First World War'],
    answer: 2,
    explanation:
      'The Battle of Spion Kop in South Africa in 1900 cost many soldiers from Liverpool their lives. Anfield\'s steep terrace got the name in 1906.',
    imageId: '14',
  },
  {
    id: 'euro-07',
    question: 'Milan\'s San Siro is officially named after which footballer?',
    options: ['Gianni Rivera', 'Giuseppe Meazza', 'Silvio Piola', 'Giacinto Facchetti'],
    answer: 1,
    explanation:
      'Meazza, who played for both Inter and AC Milan, won the World Cup with Italy in 1934 and 1938. The stadium took his name in 1980.',
    imageId: '8',
  },
  {
    id: 'euro-08',
    question: 'What makes the outside of Munich\'s Allianz Arena famous?',
    options: ['It is built into a hillside', 'It has a retractable pitch', 'It has a running track around the roof', 'Its panels light up in different colours'],
    answer: 3,
    explanation:
      'The shell is made of inflated plastic cushions that can glow red, blue or white. The arena opened in 2005 and hosted the 2006 World Cup opener.',
    imageId: '6',
  },
  {
    id: 'euro-09',
    question: 'In the 1954 World Cup final in Bern, known as the "Miracle of Bern", who beat the favourites Hungary 3-2?',
    options: ['Austria', 'Uruguay', 'Sweden', 'West Germany'],
    answer: 3,
    explanation:
      'Hungary had not lost in four years and had beaten the Germans 8-3 earlier in the same tournament. Helmut Rahn scored the winner at the Wankdorf.',
    imageId: 'e8',
  },
  {
    id: 'euro-10',
    question: 'Lisbon\'s Estadio da Luz hosted the Euro 2004 final. Which country won it?',
    options: ['Greece', 'Portugal', 'Czech Republic', 'Netherlands'],
    answer: 0,
    explanation:
      'Greece beat the hosts Portugal 1-0 with a header from Angelos Charisteas. They had also beaten Portugal in the opening game.',
    imageId: '25',
  },
];

export default questions;
