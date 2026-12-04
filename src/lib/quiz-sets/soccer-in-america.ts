import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'ussoc-01',
    question: 'At the 1950 World Cup in Belo Horizonte, the U.S. stunned England 1-0. Who scored the goal?',
    options: ['Walter Bahr', 'Joe Gaetjens', 'Frank Borghi', 'Ed Souza'],
    answer: 1,
    explanation:
      'The Haitian-born Gaetjens got his head to a shot from Walter Bahr in the first half. The result is still ranked among the biggest upsets in World Cup history.',
    imageId: '7',
  },
  {
    id: 'ussoc-02',
    question: 'Which North American Soccer League club signed Pele in 1975?',
    options: ['Tampa Bay Rowdies', 'Seattle Sounders', 'New York Cosmos', 'Chicago Sting'],
    answer: 2,
    explanation:
      'Pele made his debut at Downing Stadium on Randall\'s Island, and the club moved into Yankee Stadium the following year. He helped them win the Soccer Bowl in 1977, his final season.',
    imageId: '12',
  },
  {
    id: 'ussoc-03',
    question: 'Which West German World Cup-winning captain joined Pele at the Cosmos in 1977?',
    options: ['Gerd Muller', 'Sepp Maier', 'Berti Vogts', 'Franz Beckenbauer'],
    answer: 3,
    explanation:
      'Beckenbauer had lifted the World Cup in Munich in 1974. With him and Pele, the Cosmos drew huge crowds to their new home at Giants Stadium.',
    imageId: 'us-venue-411',
  },
  {
    id: 'ussoc-04',
    question: 'David Beckham joined the LA Galaxy in 2007 from which club?',
    options: ['Real Madrid', 'Manchester United', 'AC Milan', 'Paris Saint-Germain'],
    answer: 0,
    explanation:
      'He had just won La Liga in his last season in Madrid. MLS created its Designated Player rule, nicknamed the "Beckham Rule", so clubs could pay a star above the salary cap.',
    imageId: 's110',
  },
  {
    id: 'ussoc-05',
    question: 'The 1994 World Cup staged the first World Cup match ever played indoors. Where?',
    options: ['Astrodome', 'Kingdome', 'Pontiac Silverdome', 'Superdome'],
    answer: 2,
    explanation:
      'Real grass was grown in hexagonal trays and moved into the dome near Detroit. The U.S. drew 1-1 with Switzerland there in its opening game.',
    imageId: 'us-venue-004',
  },
  {
    id: 'ussoc-06',
    question: 'Which team did the U.S. beat 2-1 at the Rose Bowl in the 1994 World Cup, helped by an own goal?',
    options: ['Colombia', 'Switzerland', 'Romania', 'Brazil'],
    answer: 0,
    explanation:
      'Defender Andres Escobar turned the ball into his own net. He was shot dead in Medellin days after returning home.',
    imageId: '32',
  },
  {
    id: 'ussoc-07',
    question: 'On July 4, 1994, the U.S. lost a World Cup round-of-16 game 1-0 at Stanford Stadium to which eventual champion?',
    options: ['Italy', 'Germany', 'Argentina', 'Brazil'],
    answer: 3,
    explanation:
      'Bebeto scored the only goal in the second half. Brazil played most of the game with ten men after Leonardo was sent off for elbowing Tab Ramos.',
    imageId: 'us-athlete-106',
  },
  {
    id: 'ussoc-08',
    question: 'The North American Soccer League folded after which season?',
    options: ['1980', '1988', '1984', '1991'],
    answer: 2,
    explanation:
      'The Chicago Sting won the last Soccer Bowl in 1984. The U.S. then had no top-flight outdoor league until Major League Soccer kicked off in 1996.',
    imageId: 'us-venue-019',
  },
  {
    id: 'ussoc-09',
    question: 'Who scored the only goal of the first Major League Soccer game, for the San Jose Clash in April 1996?',
    options: ['Alexi Lalas', 'Eric Wynalda', 'Cobi Jones', 'Tab Ramos'],
    answer: 1,
    explanation:
      'Wynalda scored late in the game against D.C. United at Spartan Stadium. The Clash were later renamed the San Jose Earthquakes.',
    imageId: 'us-venue-248',
  },
  {
    id: 'ussoc-10',
    question: 'Which club won the first MLS Cup in 1996?',
    options: ['LA Galaxy', 'D.C. United', 'Columbus Crew', 'Tampa Bay Mutiny'],
    answer: 1,
    explanation:
      'They came from 2-0 down to beat the LA Galaxy 3-2 in a rain-soaked Foxboro Stadium. Eddie Pope headed the golden goal in extra time.',
    imageId: 'us-venue-006',
  },
];

export default questions;
