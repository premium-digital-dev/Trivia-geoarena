import type { QuizQuestion } from '../quizzes.ts';

const questions: QuizQuestion[] = [
  {
    id: 'dome-01',
    question: 'Why did Houston\'s Astrodome switch to artificial turf in 1966?',
    options: ['The grass died after the roof panels were painted to cut glare', 'Flooding ruined the field', 'The league required it', 'Rodeo events tore up the grass'],
    answer: 0,
    explanation:
      'Fielders lost fly balls in the glare of the clear roof panels, so they were painted over. The new carpet, first called ChemGrass, was renamed AstroTurf.',
    imageId: 'us-venue-408',
  },
  {
    id: 'dome-02',
    question: 'In 2002, Houston\'s Reliant Stadium (now NRG Stadium) became the first NFL stadium with what?',
    options: ['Artificial turf', 'Air conditioning', 'A retractable roof', 'A video scoreboard'],
    answer: 2,
    explanation:
      'It was built next door to the Astrodome, which had pioneered turf, air conditioning and the animated scoreboard back in the 1960s.',
    imageId: 'us-venue-017',
  },
  {
    id: 'dome-03',
    question: 'In July 1994, what fell from the roof of Seattle\'s Kingdome hours before a game?',
    options: ['A scoreboard', 'Ceiling tiles', 'A speaker cluster', 'A lighting rig'],
    answer: 1,
    explanation:
      'The falling tiles forced the Mariners to play the rest of their home games on the road. The concrete dome was later imploded, in March 2000.',
    imageId: 'us-story-213',
  },
  {
    id: 'dome-04',
    question: 'What held up the fabric roof of the Pontiac Silverdome?',
    options: ['A steel truss frame', 'A concrete shell', 'Laminated timber arches', 'Air pressure from giant fans'],
    answer: 3,
    explanation:
      'The air-supported roof covered about 10 acres. The Silverdome seated over 80,000 for football and hosted Super Bowl XVI in 1982.',
    imageId: 'us-athlete-101',
  },
  {
    id: 'dome-05',
    question: 'Minneapolis\'s U.S. Bank Stadium replaced the Metrodome, whose air-supported roof collapsed under snow in which year?',
    options: ['2004', '2010', '1998', '2013'],
    answer: 1,
    explanation:
      'The roof tore in a December 2010 blizzard, and the Vikings had to move a home game to Detroit\'s Ford Field. The new stadium has a fixed, see-through roof.',
    imageId: 'us-venue-022',
  },
  {
    id: 'dome-06',
    question: 'In 2005 the Louisiana Superdome became a shelter of last resort during which hurricane?',
    options: ['Andrew', 'Rita', 'Katrina', 'Ike'],
    answer: 2,
    explanation:
      'Winds peeled away parts of the roof covering while thousands sheltered inside. After repairs the dome reopened for the Saints in September 2006.',
    imageId: 'us-venue-240',
  },
  {
    id: 'dome-07',
    question: 'Tropicana Field\'s fixed roof has rings of what hanging over the field, which batted balls sometimes hit?',
    options: ['Skylights', 'Flagpoles', 'Ceiling fans', 'Catwalks'],
    answer: 3,
    explanation:
      'Special ground rules decide whether a ball hitting the catwalks is a home run, in play or foul. The roof is tilted toward the outfield to reduce the volume of air to cool.',
    imageId: 'us-venue-052',
  },
  {
    id: 'dome-08',
    question: 'The retractable roof of Atlanta\'s Mercedes-Benz Stadium opens like what?',
    options: ['A camera aperture', 'A sliding drawer', 'A clamshell', 'A folding fan'],
    answer: 0,
    explanation:
      'Eight translucent, triangular panels slide outward together like a camera lens opening. The stadium opened in 2017.',
    imageId: 'us-venue-014',
  },
  {
    id: 'dome-09',
    question: 'Arlington\'s new roofed Globe Life Field hosted the entire 2020 World Series. Why?',
    options: ['Hurricane damage to other parks', 'A league experiment with a neutral final', 'The COVID-19 pandemic', 'Both teams\' parks were under renovation'],
    answer: 2,
    explanation:
      'Baseball played its late-season rounds in neutral-site bubbles. The Dodgers beat the Rays in six games in front of limited crowds.',
    imageId: 'us-venue-041',
  },
  {
    id: 'dome-10',
    question: 'What is unusual about the grass field at State Farm Stadium in Glendale, Arizona?',
    options: ['It is laid over a sheet of ice', 'It sits below sea level', 'It can be flooded for water shows', 'It rolls outside on a tray to get sunlight'],
    answer: 3,
    explanation:
      'The field sits in a huge tray that slides out of the building on rails between games. The stadium, opened in 2006, also has a retractable roof.',
    imageId: 'us-venue-020',
  },
];

export default questions;
