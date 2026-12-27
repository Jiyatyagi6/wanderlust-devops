import { imageUrls } from '@/constants/images';

export interface Destination {
  name: string;
  tagline: string;
  image: string;
  glow: string; // colour of the light behind the card, from tailwind.config.js
  focus?: string; // which part of the photo to keep in view
}

// To add or change a place in the hero, edit this list.
// Keep at least 7 places, so that the wheel can turn without a gap.
export const destinations: Destination[] = [
  {
    name: 'Bali',
    tagline: 'Temples on still water',
    image: imageUrls[1],
    glow: 'bg-coral-500',
    focus: '78% 50%',
  },
  {
    name: 'London',
    tagline: 'City lights by the Thames',
    image: imageUrls[2],
    glow: 'bg-night-400',
  },
  {
    name: 'Bora Bora',
    tagline: 'Huts above the lagoon',
    image: imageUrls[3],
    glow: 'bg-spark-500',
  },
  {
    name: 'Sunset Pier',
    tagline: 'A slow walk into dusk',
    image: imageUrls[4],
    glow: 'bg-coral-600',
  },
  { name: 'Maldives', tagline: 'An island of your own', image: imageUrls[5], glow: 'bg-night-500' },
  {
    name: 'Snow Peaks',
    tagline: 'First light on the ridge',
    image: imageUrls[6],
    glow: 'bg-coral-300',
  },
  {
    name: 'Alpine Lake',
    tagline: 'Clear water, tall pines',
    image: imageUrls[0],
    glow: 'bg-spark-700',
  },
];
