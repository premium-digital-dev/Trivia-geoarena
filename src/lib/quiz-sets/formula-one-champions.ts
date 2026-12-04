import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'f1champ-01',
    question: 'How many Formula One World Championships did Juan Manuel Fangio win?',
    options: ['Three', 'Four', 'Five', 'Six'],
    answer: 2,
    explanation:
      'The Argentine won with Alfa Romeo, Maserati, Mercedes and Ferrari between 1951 and 1957. His record stood until Michael Schumacher took a sixth title in 2003.',
    imageId: '23',
  },
  {
    id: 'f1champ-02',
    question: 'In 1961, Phil Hill became the first American-born driver to win the Formula One World Championship. Which team did he drive for?',
    options: ['Lotus', 'Cooper', 'BRM', 'Ferrari'],
    answer: 3,
    explanation:
      'He clinched the title at Monza, in a race overshadowed by the death of his teammate and title rival Wolfgang von Trips.',
    imageId: 'a13',
  },
  {
    id: 'f1champ-03',
    question: 'Mario Andretti won the 1978 World Championship driving for which team?',
    options: ['Ferrari', 'Lotus', 'McLaren', 'Brabham'],
    answer: 1,
    explanation:
      'His Lotus 79 used ground effect to suck itself to the track. A year earlier he had won the Long Beach street race for the same team.',
    imageId: 'us-story-220',
  },
  {
    id: 'f1champ-04',
    question: 'Jim Clark won his first world title in 1963. How many of that season\'s ten races did he win?',
    options: ['Seven', 'Five', 'Eight', 'Six'],
    answer: 0,
    explanation:
      'His Lotus 25 won in Belgium, the Netherlands, France, Britain, Italy, Mexico and South Africa, including the British Grand Prix at Silverstone.',
    imageId: 's83',
  },
  {
    id: 'f1champ-05',
    question: 'The McLaren teammates collided at the chicane at Suzuka in 1989. Who left Japan as world champion?',
    options: ['Ayrton Senna', 'Nigel Mansell', 'Alain Prost', 'Gerhard Berger'],
    answer: 2,
    explanation:
      'Senna rejoined and won the race but was disqualified, handing Prost the title. A year later at Suzuka, Senna drove into Prost at the first corner to clinch his own crown.',
    imageId: 's85',
  },
  {
    id: 'f1champ-06',
    question: 'Michael Schumacher won his first two world titles, in 1994 and 1995, with which team?',
    options: ['Williams', 'Benetton', 'Jordan', 'McLaren'],
    answer: 1,
    explanation:
      'He had made his debut for Jordan at Spa in 1991 before Benetton signed him. His 1994 title was settled by a collision with Damon Hill in Adelaide.',
    imageId: 's84',
  },
  {
    id: 'f1champ-07',
    question: 'Who is the only driver to be crowned Formula One World Champion after his death?',
    options: ['Wolfgang von Trips', 'Ronnie Peterson', 'Jochen Rindt', 'Gilles Villeneuve'],
    answer: 2,
    explanation:
      'The Austrian Lotus driver was killed in practice at Monza in September 1970, and no rival overtook his points total in the remaining races.',
    imageId: '28',
  },
  {
    id: 'f1champ-08',
    question: 'At Fuji in 1976, Niki Lauda pulled out of the title-deciding race in torrential rain. Who took the championship by one point?',
    options: ['Jody Scheckter', 'James Hunt', 'Clay Regazzoni', 'Mario Andretti'],
    answer: 1,
    explanation:
      'Lauda had been badly burned in a crash at the Nürburgring less than three months earlier. Hunt finished third in Japan to win the title for McLaren.',
    imageId: 's90',
  },
  {
    id: 'f1champ-09',
    question: 'In 1966, who became the only driver to win the World Championship in a car bearing his own name?',
    options: ['Bruce McLaren', 'Dan Gurney', 'John Surtees', 'Jack Brabham'],
    answer: 3,
    explanation:
      'The Australian won in a Brabham-Repco. It was his third title, after those he won with Cooper in 1959 and 1960.',
    imageId: 's100',
  },
  {
    id: 'f1champ-10',
    question: 'In 2008, Lewis Hamilton clinched his first title in the final corners in Brazil. Whom did he beat by one point?',
    options: ['Felipe Massa', 'Kimi Räikkönen', 'Fernando Alonso', 'Robert Kubica'],
    answer: 0,
    explanation:
      'Hamilton passed Timo Glock\'s Toyota near the end to take the fifth place he needed. Massa had already crossed the line as winner of his home race at Interlagos.',
    imageId: 's89',
  },
];

export default questions;
