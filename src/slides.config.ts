import type { Slide } from './types'

export const slides: Slide[] = [
  {
    id: 'chapter-one',
    type: 'opener',
    label: 'Placeholder Opener',
    title: 'Your Title Goes Here',
    subtitle:
      'Replace this with the opening line for your wrapped-style story. This is just scaffold copy for testing layout and pacing.',
    image:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 'days-of-us',
    type: 'stat',
    label: 'Placeholder Stat',
    number: 123,
    unit: 'Days together.',
    caption: 'Replace this with a short caption explaining what this number means.',
    accentColor: 'amber',
  },
  {
    id: 'landmark-map',
    type: 'visual',
    variant: 'landmarks',
    title: 'Landmarks We Keep Orbiting',
    subtitle:
      'Replace this placeholder map image with a real campus map or screenshot, then position each clickable red pin over the correct landmark.',
    mapImage:
      'https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=1600&q=80',
    places: [
      {
        name: 'Landmark Placeholder One',
        description: 'Add a memory for this landmark and swap in the real image later.',
        meta: 'Near the main walk',
        tag: 'Pin 01',
        x: 21,
        y: 36,
        image:
          'https://images.unsplash.com/photo-1544413660-299165566b1d?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Landmark Placeholder Two',
        description: 'Use this for another memorable campus spot.',
        meta: 'Good for a detour',
        tag: 'Pin 02',
        x: 51,
        y: 58,
        image:
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Landmark Placeholder Three',
        description: 'Replace this with a specific landmark and a short story.',
        meta: 'Unexpected favorite',
        tag: 'Pin 03',
        x: 67,
        y: 29,
        image:
          'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Landmark Placeholder Four',
        description: 'Add a fourth pin or remove it if you want a tighter map.',
        meta: 'End of route energy',
        tag: 'Pin 04',
        x: 79,
        y: 72,
      },
    ],
  },
  {
    id: 'date-spots',
    type: 'visual',
    variant: 'dates',
    title: 'Dates, But Make Them Specific',
    subtitle:
      'This replaces the old memories grid with a more curated date-spot layout. Each card can stand for one date, one ritual, or one recurring hangout.',
    places: [
      {
        name: 'Date Placeholder One',
        description: 'Describe the date, why it mattered, or what made it funny.',
        meta: 'Month / vibe / note',
        tag: '01',
        image:
          'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Date Placeholder Two',
        description: 'Use this card for a meal, walk, event, or one-off plan.',
        meta: 'Month / vibe / note',
        tag: '02',
        image:
          'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Date Placeholder Three',
        description: 'This layout works well when each card has a distinct visual identity.',
        meta: 'Month / vibe / note',
        tag: '03',
        image:
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Date Placeholder Four',
        description: 'You can keep 3-5 of these and let one expanded detail panel do the storytelling.',
        meta: 'Month / vibe / note',
        tag: '04',
        image:
          'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'funny-quote',
    type: 'funny',
    label: 'Placeholder Funny Slide',
    content: '"Insert favorite quote here."',
    caption: 'This can be an inside joke, recurring phrase, or a short funny observation.',
  },
  {
    id: 'personality-chart',
    type: 'funny',
    label: 'Placeholder Chart',
    content: 'An Interactive Personality Breakdown',
    caption: 'Hover the legend items and replace these categories with something more specific to your story.',
    chartData: [
      { label: 'Category One', value: 34, color: '#ff5f6d' },
      { label: 'Category Two', value: 26, color: '#ffd166' },
      { label: 'Category Three', value: 21, color: '#43d9ff' },
      { label: 'Category Four', value: 19, color: '#7cff8f' },
    ],
  },
  {
    id: 'quiz-gate',
    type: 'interactive',
    label: 'Placeholder Quiz',
    title: 'Replace these with three custom questions.',
    questions: [
      {
        question: 'Placeholder question one?',
        options: [
          'Option A',
          'Option B',
          'Option C',
          'Option D',
        ],
        correctIndex: 0,
        wrongResponses: [
          'Wrong answer placeholder one.',
          'Wrong answer placeholder two.',
          'Wrong answer placeholder three.',
        ],
      },
      {
        question: 'Placeholder question two?',
        options: [
          'Option A',
          'Option B',
          'Option C',
          'Option D',
        ],
        correctIndex: 1,
        wrongResponses: [
          'Wrong answer placeholder one.',
          'Wrong answer placeholder two.',
          'Wrong answer placeholder three.',
        ],
      },
      {
        question: 'Placeholder question three?',
        options: [
          'Option A',
          'Option B',
          'Option C',
          'Option D',
        ],
        correctIndex: 2,
        wrongResponses: [
          'Wrong answer placeholder one.',
          'Wrong answer placeholder two.',
          'Wrong answer placeholder three.',
        ],
      },
    ],
    successMessage: 'Success message placeholder.',
  },
  {
    id: 'photo-one',
    type: 'photo',
    image:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1600&q=80',
    caption: 'Photo caption placeholder.',
    subcaption: 'Replace with a subcaption or remove this field.',
  },
  {
    id: 'personal-stat',
    type: 'stat',
    label: 'Placeholder Personal Stat',
    number: 100,
    unit: 'Percent placeholder.',
    caption: 'Use this for a personal number that only makes sense in your story.',
    accentColor: 'amber',
  },
  {
    id: 'photo-two',
    type: 'photo',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
    caption: 'Second photo caption placeholder.',
    subcaption: 'Replace with another short line or remove it.',
  },
  {
    id: 'closer',
    type: 'closer',
    label: 'Placeholder Letter',
    letter: [
      'Replace this with the first paragraph of your final letter.',
      'Replace this with the second paragraph of your final letter.',
      'Replace this with the final paragraph of your final letter.',
    ],
    sign: 'Your signoff here',
  },
]
