import { destinations } from '@/constants/destinations';

// The scroll story on the home page. Edit the text here.
// "place" must be a name from destinations.ts, because the photo comes from there.
const text = [
  {
    place: 'Alpine Lake',
    title: 'Leave the noise',
    story: 'Every journey starts with one quiet morning, a small bag and no fixed plan.',
  },
  {
    place: 'Bali',
    title: 'Slow down',
    story: 'Walk without a map. Sit by the water. Let the place decide how long you stay.',
  },
  {
    place: 'London',
    title: 'Get lost in lights',
    story: 'Trade the silence for a skyline, and find the street that no guidebook mentions.',
  },
  {
    place: 'Sunset Pier',
    title: 'Bring a story home',
    story: 'The photos fade. The story you tell about them does not. So write it down.',
  },
];

export const chapters = text.map((chapter) => ({
  ...chapter,
  image: destinations.find((destination) => destination.name === chapter.place)?.image ?? '',
}));
