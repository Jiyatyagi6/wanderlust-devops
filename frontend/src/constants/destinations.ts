import { imageUrls } from '@/constants/images';

// The small things that burst out of the globe
export type Bit = 'leaf' | 'drop' | 'snow' | 'spark';

export interface Source {
  label: string;
  url: string;
}

export interface Destination {
  name: string;
  tagline: string;
  image: string;
  glow: string; // colour of the light behind the globe, from tailwind.config.js
  bit: Bit; // what bursts out of the globe for this place
  kind: 'place' | 'idea'; // a real place, or an idea for a type of trip
  facts: { label: string; value: string }[]; // four short facts beside the globe
  goodToKnow: string;
  guide: { title: string; items: string[] }[]; // two short lists
  tip: string;
  sources: Source[];
}

// All travel information about the places lives here.
// Check a fact on a reliable website before you change it, and keep the link in "sources".
// Last check of all facts: December 2026.
export const FACTS_CHECKED = 'December 2026';

export const destinations: Destination[] = [
  {
    name: 'Bali',
    tagline: 'Temples on still water',
    image: imageUrls[1],
    glow: 'text-coral-500',
    bit: 'leaf',
    kind: 'place',
    facts: [
      { label: 'Country', value: 'Indonesia' },
      { label: 'Best time', value: 'April to October, the dry season' },
      { label: 'Currency', value: 'Indonesian rupiah (IDR)' },
      { label: 'Languages', value: 'Indonesian, Balinese' },
    ],
    goodToKnow:
      'Bali’s rice farmers have shared water through a system called subak since the 9th century. UNESCO listed it in 2012.',
    guide: [
      {
        title: 'What to see',
        items: [
          'Ulun Danu Bratan, the temple on the lake',
          'The rice terraces of Jatiluwih',
          'Uluwatu, a cliff temple with kecak dance shows',
        ],
      },
      {
        title: 'What to eat',
        items: [
          'Nasi campur: rice with many small dishes',
          'Lawar: a chopped Balinese salad',
          'Babi guling: roast pork with spices',
        ],
      },
    ],
    tip: 'Wear a sarong and a sash when you enter a temple.',
    sources: [
      { label: 'UNESCO: Subak', url: 'https://whc.unesco.org/en/list/1194' },
      { label: 'Wikivoyage: Bali', url: 'https://en.wikivoyage.org/wiki/Bali' },
      {
        label: 'Lonely Planet: when to go',
        url: 'https://www.lonelyplanet.com/articles/best-time-to-visit-bali',
      },
    ],
  },
  {
    name: 'London',
    tagline: 'City lights by the Thames',
    image: imageUrls[2],
    glow: 'text-night-400',
    bit: 'spark',
    kind: 'place',
    facts: [
      { label: 'Country', value: 'United Kingdom' },
      { label: 'Best time', value: 'July and August are the warmest months' },
      { label: 'Currency', value: 'Pound sterling (GBP)' },
      { label: 'Language', value: 'English' },
    ],
    goodToKnow:
      'Tower Bridge opened in 1894. In its first year, the road was lifted for ships more than 6,000 times.',
    guide: [
      {
        title: 'What to see',
        items: [
          'Tower Bridge and the river Thames',
          'British Museum: the main collection is free',
          'Tate Modern: the main collection is free',
        ],
      },
      {
        title: 'What to eat',
        items: [
          'Pie and mash, from the East End',
          'Sunday roast with gravy',
          'Street food at Borough Market',
        ],
      },
    ],
    tip: 'Use the same bank card for every bus and Tube trip. The fare then stops at a daily limit.',
    sources: [
      { label: 'Tower Bridge', url: 'https://www.towerbridge.org.uk/about-us' },
      {
        label: 'Visit London: free museums',
        url: 'https://www.visitlondon.com/things-to-do/sightseeing/london-attraction/museum/free-museums-in-london',
      },
      {
        label: 'TfL: daily limit',
        url: 'https://tfl.gov.uk/how-to-pay/pay-as-you-go/fare-capping',
      },
    ],
  },
  {
    name: 'Bora Bora',
    tagline: 'Huts above the lagoon',
    image: imageUrls[3],
    glow: 'text-spark-500',
    bit: 'drop',
    kind: 'place',
    facts: [
      { label: 'Where', value: 'French Polynesia, South Pacific' },
      { label: 'Best time', value: 'May to October, the dry season' },
      { label: 'Currency', value: 'CFP franc (XPF)' },
      { label: 'Languages', value: 'French, Tahitian' },
    ],
    goodToKnow:
      'The airport is on its own small island, so every visitor reaches the main island by boat.',
    guide: [
      {
        title: 'What to see',
        items: [
          'The lagoon, by boat or with a snorkel',
          'Mount Otemanu, the highest point at 727 m',
          'Matira Beach, which is open to everyone',
        ],
      },
      {
        title: 'What to eat',
        items: [
          'Poisson cru: raw fish in lime juice and coconut milk',
          'Snacks from the stands at Matira',
        ],
      },
    ],
    tip: 'Prices are often lower from December to March, but expect more rain.',
    sources: [
      { label: 'Wikivoyage: Bora Bora', url: 'https://en.wikivoyage.org/wiki/Bora_Bora' },
      {
        label: 'Lonely Planet: when to go',
        url: 'https://www.lonelyplanet.com/articles/best-time-to-visit-bora-bora',
      },
    ],
  },
  {
    name: 'Sunset Pier',
    tagline: 'A slow walk into dusk',
    image: imageUrls[4],
    glow: 'text-coral-600',
    bit: 'spark',
    kind: 'idea',
    facts: [
      { label: 'Trip idea', value: 'An evening by the sea' },
      { label: 'Where', value: 'Any coast that faces west' },
      { label: 'Best light', value: 'The last hour before sunset' },
      { label: 'Check first', value: 'Sunset time and tide times' },
    ],
    goodToKnow:
      'At sunset, light crosses more air. The blue is scattered away, and the red and orange stay.',
    guide: [
      {
        title: 'What to do',
        items: [
          'Arrive one hour early and choose your place',
          'Put a person or a boat in front of the sun for a clear shape',
          'Stay after sunset: the colours often change again',
        ],
      },
      {
        title: 'What to bring',
        items: ['A light jacket for the sea wind', 'A torch for the walk back', 'A small tripod'],
      },
    ],
    tip: 'Never look at the sun through a camera with an optical viewfinder.',
    sources: [],
  },
  {
    name: 'Maldives',
    tagline: 'An island of your own',
    image: imageUrls[5],
    glow: 'text-night-500',
    bit: 'drop',
    kind: 'place',
    facts: [
      { label: 'Where', value: 'Indian Ocean, South Asia' },
      { label: 'Best time', value: 'December to April, when it is driest' },
      { label: 'Currency', value: 'Maldivian rufiyaa (MVR)' },
      { label: 'Language', value: 'Dhivehi' },
    ],
    goodToKnow:
      'The Maldives has about 1,190 coral islands, and people live on about 200. It is the lowest-lying country in the world.',
    guide: [
      {
        title: 'What to see',
        items: [
          'Coral reefs, with a snorkel or on a dive',
          'The Old Friday Mosque in Malé, built of coral stone in 1658',
          'Daily life on a local island',
        ],
      },
      {
        title: 'What to eat',
        items: [
          'Mas huni: tuna, coconut, onion and chilli',
          'Garudhiya: a clear fish soup',
          'Hedhikaa: small snacks, often with fish',
        ],
      },
    ],
    tip: 'On local islands, cover your shoulders and wear swimwear only on the marked beaches. Alcohol is sold only at resorts.',
    sources: [
      { label: 'Wikivoyage: Maldives', url: 'https://en.wikivoyage.org/wiki/Maldives' },
      {
        label: 'UNESCO: coral stone mosques',
        url: 'https://whc.unesco.org/en/tentativelists/5812/',
      },
    ],
  },
  {
    name: 'Snow Peaks',
    tagline: 'First light on the ridge',
    image: imageUrls[6],
    glow: 'text-coral-300',
    bit: 'snow',
    kind: 'idea',
    facts: [
      { label: 'Trip idea', value: 'A walk in high mountains' },
      { label: 'Start', value: 'Early, to be down by early afternoon' },
      { label: 'Above 3,000 m', value: 'Sleep at most 500 m higher each night' },
      { label: 'Check first', value: 'The mountain weather forecast' },
    ],
    goodToKnow:
      'In summer, mountain thunderstorms usually build in the early afternoon. That is why walkers start early.',
    guide: [
      {
        title: 'What to do',
        items: [
          'Tell someone your route and your return time',
          'Go up slowly, and add a rest day for every 1,000 m',
          'Turn back early if the weather changes',
        ],
      },
      {
        title: 'What to bring',
        items: [
          'Several thin layers and a waterproof jacket',
          'Sunscreen and sunglasses',
          'Water, food, a map and a torch',
        ],
      },
    ],
    tip: 'Headache and sickness can be signs of altitude illness. Do not go higher until they pass.',
    sources: [
      {
        label: 'CDC: altitude illness',
        url: 'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html',
      },
      {
        label: 'US National Park Service: lightning',
        url: 'https://www.nps.gov/yose/planyourvisit/lightning.htm',
      },
    ],
  },
  {
    name: 'Alpine Lake',
    tagline: 'Clear water, tall pines',
    image: imageUrls[0],
    glow: 'text-spark-700',
    bit: 'leaf',
    kind: 'idea',
    facts: [
      { label: 'Trip idea', value: 'A quiet day by a mountain lake' },
      { label: 'Best time', value: 'Summer, when the paths are free of snow' },
      { label: 'The water', value: 'Cold, also in summer' },
      { label: 'Check first', value: 'Path closures and local rules' },
    ],
    goodToKnow:
      'Many glacier lakes look turquoise because the ice grinds rock into a fine powder that floats in the water and scatters light.',
    guide: [
      {
        title: 'What to do',
        items: [
          'Come in the morning for still water and reflections',
          'Walk around the lake on the marked path',
          'Enter cold water slowly, and never swim alone',
        ],
      },
      {
        title: 'What to bring',
        items: ['Shoes with a good grip', 'A warm layer', 'A bag to take your rubbish home'],
      },
    ],
    tip: 'Watch wild animals from far away, and do not feed them.',
    sources: [
      {
        label: 'NASA: why lakes turn turquoise',
        url: 'https://science.nasa.gov/earth/earth-observatory/how-glaciers-turn-lakes-turquoise-145055',
      },
    ],
  },
];
