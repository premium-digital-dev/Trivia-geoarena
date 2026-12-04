import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'olyhoops-01',
    question: 'When basketball made its Olympic debut at Berlin in 1936, what kind of court were the games played on?',
    options: ['Indoor hardwood', 'Grass', 'Outdoor clay tennis courts', 'Asphalt'],
    answer: 2,
    explanation:
      'Rain turned the court to mud during the final, which ended 19-8. James Naismith, the game\'s inventor, was in Berlin to watch.',
    imageId: 'a1',
  },
  {
    id: 'olyhoops-02',
    question: 'Which country did the United States beat in that muddy 1936 Olympic final?',
    options: ['Mexico', 'Philippines', 'Poland', 'Canada'],
    answer: 3,
    explanation:
      'Mexico took the bronze medal. The U.S. men then won every Olympic tournament through 1968.',
    imageId: 's106',
  },
  {
    id: 'olyhoops-03',
    question: 'The Soviet Union beat the U.S. 51-50 in the disputed 1972 Olympic final in Munich. Who scored the winning basket?',
    options: ['Sergei Belov', 'Modestas Paulauskas', 'Aleksandr Belov', 'Alzhan Zharmukhamedov'],
    answer: 2,
    explanation:
      'The last three seconds were played again after confusion at the scorer\'s table, and Belov laid in a full-court pass at the buzzer. The American players refused their silver medals.',
    imageId: 'a9',
  },
  {
    id: 'olyhoops-04',
    question: 'Who was the only college player on the 1992 Dream Team?',
    options: ['Shaquille O\'Neal', 'Christian Laettner', 'Grant Hill', 'Bobby Hurley'],
    answer: 1,
    explanation:
      'The Duke forward got the 12th spot ahead of Shaquille O\'Neal. Every other player on the roster was already a pro.',
    imageId: 'us-athlete-114',
  },
  {
    id: 'olyhoops-05',
    question: 'Who was head coach of the 1992 Dream Team in Barcelona?',
    options: ['Lenny Wilkens', 'Pat Riley', 'Mike Krzyzewski', 'Chuck Daly'],
    answer: 3,
    explanation:
      'Daly had won two titles with the Detroit Pistons. His assistants included Lenny Wilkens and Duke\'s Mike Krzyzewski.',
    imageId: '18',
  },
  {
    id: 'olyhoops-06',
    question: 'The Dream Team won the 1992 gold medal game 117-85 against which country?',
    options: ['Croatia', 'Lithuania', 'Spain', 'Unified Team'],
    answer: 0,
    explanation:
      'Led by Drazen Petrovic and Toni Kukoc, Croatia was playing its first Olympics as an independent nation. Lithuania took the bronze.',
    imageId: '3',
  },
  {
    id: 'olyhoops-07',
    question: 'At Athens in 2004 the U.S. men lost a semifinal and settled for bronze. Which team beat them and went on to win gold?',
    options: ['Italy', 'Lithuania', 'Argentina', 'Spain'],
    answer: 2,
    explanation:
      'Manu Ginobili\'s team beat Italy in the final. The Americans had also lost their opening game of the tournament to Puerto Rico.',
    imageId: 'e15',
  },
  {
    id: 'olyhoops-08',
    question: 'In which year did women\'s basketball join the Olympic program?',
    options: ['1964', '1972', '1980', '1976'],
    answer: 3,
    explanation:
      'At the Montreal Games the Soviet Union won gold behind towering center Uljana Semjonova, and the United States took silver.',
    imageId: 'e29',
  },
  {
    id: 'olyhoops-09',
    question: 'How many Olympic gold medals did Lisa Leslie win?',
    options: ['Two', 'Three', 'Four', 'Five'],
    answer: 2,
    explanation:
      'She won at four straight Games, from Atlanta 1996 to Beijing 2008, while starring for the Los Angeles Sparks.',
    imageId: 'us-venue-058',
  },
  {
    id: 'olyhoops-10',
    question: 'Which American played in five Olympic basketball tournaments, winning four golds and a bronze?',
    options: ['Cheryl Miller', 'Teresa Edwards', 'Sheryl Swoopes', 'Dawn Staley'],
    answer: 1,
    explanation:
      'Her first gold came at the Forum in Inglewood in 1984 and her last at Sydney in 2000, with bronze at Barcelona in 1992.',
    imageId: 'us-story-020',
  },
];

export default questions;
