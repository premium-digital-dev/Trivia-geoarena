import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'gym-01',
    question: 'Duke students camp out for weeks in a tent city outside Cameron Indoor Stadium before big games. What is it called?',
    options: ['Blue Devil Village', 'Krzyzewskiville', 'Camp Cameron', 'Tobacco Road'],
    answer: 1,
    explanation:
      'The arena opened in 1940 as Duke Indoor Stadium and was renamed in 1972 for Eddie Cameron, the school\'s former coach and athletic director.',
    imageId: 'us-athlete-114',
  },
  {
    id: 'gym-02',
    question: 'The court inside Kansas\' Allen Fieldhouse is named after whom?',
    options: ['Adolph Rupp', 'Roy Williams', 'James Naismith', 'Larry Brown'],
    answer: 2,
    explanation:
      'Naismith invented basketball in 1891 and coached Kansas from 1898 to 1907. He is the only coach in the school\'s history with a losing record.',
    imageId: 'us-venue-242',
  },
  {
    id: 'gym-03',
    question: 'Kansas coach Forrest Allen, honored by Allen Fieldhouse, was nicknamed "Phog" because of what?',
    options: ['His habit of chewing cigars', 'Glasses that kept fogging up', 'A famous win in a foggy gym', 'His booming foghorn voice'],
    answer: 3,
    explanation:
      'He got the name as a young baseball umpire. Allen founded the National Association of Basketball Coaches in 1927 and helped get basketball into the 1936 Olympics.',
    imageId: 'us-story-228',
  },
  {
    id: 'gym-04',
    question: 'Hinkle Fieldhouse in Indianapolis took its current name in 1966. What was it called before?',
    options: ['Butler Fieldhouse', 'Indiana Fieldhouse', 'Hoosier Gym', 'Bulldog Arena'],
    answer: 0,
    explanation:
      'It opened in 1928 as the largest basketball arena in the country, with about 15,000 seats. The new name honored Tony Hinkle, Butler\'s longtime coach.',
    imageId: 'us-story-240',
  },
  {
    id: 'gym-05',
    question: 'The floor at UCLA\'s Pauley Pavilion is named for which coach and his wife, Nell?',
    options: ['Gene Bartow', 'John Wooden', 'Jim Harrick', 'Ben Howland'],
    answer: 1,
    explanation:
      'Pauley Pavilion opened in 1965 and is named for oilman and university regent Edwin W. Pauley, a major donor to its construction.',
    imageId: 'us-story-221',
  },
  {
    id: 'gym-06',
    question: 'Which university owns the Palestra, the Philadelphia gym known as the "Cathedral of College Basketball"?',
    options: ['Temple', 'Villanova', 'Saint Joseph\'s', 'Penn'],
    answer: 3,
    explanation:
      'It opened in 1926 and is the traditional home of the Big 5, the rivalry among Philadelphia\'s college teams.',
    imageId: 'us-venue-082',
  },
  {
    id: 'gym-07',
    question: 'Kentucky\'s Rupp Arena honors coach Adolph Rupp. How many NCAA titles did he win?',
    options: ['Three', 'Five', 'Four', 'Six'],
    answer: 2,
    explanation:
      'His Wildcats won in 1948, 1949, 1951 and 1958. Rupp Arena opened in 1976, four years after he retired.',
    imageId: 'us-story-212',
  },
  {
    id: 'gym-08',
    question: 'Phog Allen recruited which future legend to Kansas, but had to retire at 70 before coaching him in a varsity game?',
    options: ['Wilt Chamberlain', 'Bill Russell', 'Oscar Robertson', 'Elgin Baylor'],
    answer: 0,
    explanation:
      'Kansas made Allen retire in 1956. Under Dick Harp, Chamberlain led the Jayhawks to the 1957 final, which they lost to North Carolina in triple overtime.',
    imageId: 'us-athlete-108',
  },
  {
    id: 'gym-09',
    question: 'Oregon, who now play at Matthew Knight Arena, won the first NCAA tournament in 1939. What was that team\'s nickname?',
    options: ['Whiz Kids', 'Fabulous Five', 'Tall Firs', 'Fiddlin\' Five'],
    answer: 2,
    explanation:
      'Howard Hobson\'s team beat Ohio State 46-33 in the final, which was played in Evanston, Illinois.',
    imageId: 'us-venue-263',
  },
  {
    id: 'gym-10',
    question: 'Maryland won its first national title in 2002, its last season at Cole Field House. Who coached the Terrapins?',
    options: ['Lefty Driesell', 'Bob Wade', 'Mark Turgeon', 'Gary Williams'],
    answer: 3,
    explanation:
      'Maryland beat Indiana in the final in Atlanta, then moved into the new Comcast Center the following season.',
    imageId: 'us-story-214',
  },
];

export default questions;
