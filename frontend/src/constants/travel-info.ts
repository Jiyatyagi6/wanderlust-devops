import type { Source } from '@/constants/destinations';

// Travel tips and questions on the home page. Edit the text here.

export const travelTips: { title: string; points: string[]; source?: Source }[] = [
  {
    title: 'Before you book',
    points: [
      'Read your government’s travel advice for the country.',
      'Check the visa and passport rules. Some countries want a passport that is valid long after your trip.',
      'Buy travel insurance as soon as you book.',
    ],
    source: {
      label: 'UK travel checklist',
      url: 'https://www.gov.uk/guidance/foreign-travel-checklist',
    },
  },
  {
    title: 'Packing',
    points: [
      'Pack clothes that you can wear in layers.',
      'Keep medicine, documents and a charger in your hand luggage.',
      'Leave some space for the way home.',
    ],
  },
  {
    title: 'Budget',
    points: [
      'Plan a daily amount for food, transport and tickets.',
      'Travel just before or after the high season: it is often cheaper and quieter.',
      'Ask your bank about fees for cards and cash abroad.',
    ],
  },
  {
    title: 'Health',
    points: [
      'Ask about vaccines early, about eight weeks before you leave.',
      'Use sunscreen, and put it on again every two hours.',
      'Carry medicine in its original box.',
    ],
    source: {
      label: 'CDC: before you travel',
      url: 'https://wwwnc.cdc.gov/travel/page/before-travel',
    },
  },
  {
    title: 'Safety',
    points: [
      'Leave a copy of your passport with someone at home.',
      'Save the local emergency number before you arrive.',
      'Carry two ways to pay, in two different places.',
    ],
  },
  {
    title: 'Respect',
    points: [
      'Learn hello and thank you in the local language.',
      'Ask before you take a photo of a person.',
      'Follow the dress rules at temples, mosques and churches.',
    ],
  },
];

export const questions: { question: string; answer: string }[] = [
  {
    question: 'How do I know if I need a visa?',
    answer:
      'It depends on your passport and the country. Look at the website of that country’s embassy or immigration office, and check again shortly before you travel.',
  },
  {
    question: 'When should I buy travel insurance?',
    answer:
      'As soon as you book. The insurance can then also help if you must cancel before the trip starts.',
  },
  {
    question: 'When is the best time to travel?',
    answer:
      'That is different for each place. The destination guides above show the best months. The weeks just before and after the high season are often a good balance of weather, price and crowds.',
  },
  {
    question: 'How do I share my own story?',
    answer:
      'Choose “Create post” in the menu, add a title, a photo, a topic and your text, and publish it. You do not need an account.',
  },
  {
    question: 'Where do the travel facts come from?',
    answer:
      'From public sources such as UNESCO, the CDC and official tourism pages. Each guide links to its sources. Rules and prices change, so check them before you book.',
  },
];
