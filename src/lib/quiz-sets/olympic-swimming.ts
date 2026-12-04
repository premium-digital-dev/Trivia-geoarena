import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'swim-01',
    question: 'Besides freestyle, which stroke did Mark Spitz swim in his individual events at Munich in 1972?',
    options: ['Backstroke', 'Butterfly', 'Breaststroke', 'Individual medley'],
    answer: 1,
    explanation:
      'He won the 100 m and 200 m in both freestyle and butterfly, plus three relays. Every one of his seven wins came in world record time.',
    imageId: 'a9',
  },
  {
    id: 'swim-02',
    question: 'In Beijing in 2008, Michael Phelps won the 100 m butterfly by what margin?',
    options: ['0.10 seconds', '0.05 seconds', '0.21 seconds', '0.01 seconds'],
    answer: 3,
    explanation:
      'He out-touched Serbia\'s Milorad Cavic for his seventh gold of the Games, matching Mark Spitz. The 4x100 m medley relay then gave him an eighth.',
    imageId: 'a3',
  },
  {
    id: 'swim-03',
    question: 'How many Olympic gold medals did Michael Phelps win in a career that ended at Rio 2016?',
    options: ['18', '21', '23', '28'],
    answer: 2,
    explanation:
      'He won 28 medals in all, swimming at five Olympics from Sydney 2000 to Rio 2016.',
    imageId: '7',
  },
  {
    id: 'swim-04',
    question: 'After winning five Olympic swimming golds in 1924 and 1928, Johnny Weissmuller became famous on screen as which character?',
    options: ['Flash Gordon', 'The Lone Ranger', 'Tarzan', 'Buck Rogers'],
    answer: 2,
    explanation:
      'He played the role in a dozen films starting in 1932. In 1922 he had become the first man to swim 100 m freestyle in under a minute.',
    imageId: 'e14',
  },
  {
    id: 'swim-05',
    question: 'Duke Kahanamoku, Olympic 100 m freestyle champion in 1912 and 1920, helped spread which sport around the world?',
    options: ['Water polo', 'Surfing', 'Beach volleyball', 'Triathlon'],
    answer: 1,
    explanation:
      'The Hawaiian gave surfing demonstrations in Australia and California. A statue of him stands on Waikiki Beach in Honolulu.',
    imageId: 'us-out-003',
  },
  {
    id: 'swim-06',
    question: 'At the 1988 Seoul Games, 17-year-old Janet Evans won the 400 m and 800 m freestyle and which other event?',
    options: ['400 m individual medley', '200 m freestyle', '200 m butterfly', '1500 m freestyle'],
    answer: 0,
    explanation:
      'Her 400 m freestyle win came in a world record. Eight years later in Atlanta, she handed the Olympic torch to Muhammad Ali.',
    imageId: 'e31',
  },
  {
    id: 'swim-07',
    question: 'Katie Ledecky won her first Olympic gold at London 2012, aged 15. In which event?',
    options: ['400 m freestyle', '200 m freestyle', '1500 m freestyle', '800 m freestyle'],
    answer: 3,
    explanation:
      'She was the youngest member of the U.S. team and won by more than four seconds.',
    imageId: 'a4',
  },
  {
    id: 'swim-08',
    question: 'Dara Torres won three silver medals at the 2008 Beijing Games. How old was she?',
    options: ['37', '39', '41', '43'],
    answer: 2,
    explanation:
      'She lost the 50 m freestyle by just 0.01 seconds. Her Olympic career had begun at Los Angeles in 1984.',
    imageId: 'us-athlete-108',
  },
  {
    id: 'swim-09',
    question: 'Which American swimmer won four gold medals at the 1964 Tokyo Olympics?',
    options: ['John Naber', 'Mark Spitz', 'Don Schollander', 'Mike Burton'],
    answer: 2,
    explanation:
      'He won the 100 m and 400 m freestyle and swam on the winning 4x100 m and 4x200 m freestyle relays.',
    imageId: 'a6',
  },
  {
    id: 'swim-10',
    question: 'How many gold medals did Michael Phelps win at the 2004 Athens Olympics?',
    options: ['Four', 'Six', 'Five', 'Seven'],
    answer: 1,
    explanation:
      'He also took two bronzes, one of them behind Ian Thorpe in the 200 m freestyle. He was 19 at the time.',
    imageId: 'e15',
  },
];

export default questions;
