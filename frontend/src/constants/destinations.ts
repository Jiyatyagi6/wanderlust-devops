import { imageUrls } from '@/constants/images';

export interface Destination {
  name: string;
  tagline: string;
  image: string;
  glow: string;
  focus?: string; // which part of the photo to keep in view
}

// To add or change a place in the hero, edit this list.
// Keep at least 7 places, so that the wheel can turn without a gap.
export const destinations: Destination[] = [
  {
    name: 'Bali',
    tagline: 'Temples on still water',
    image: imageUrls[1],
    glow: '#f97316',
    focus: '78% 50%',
  },
  { name: 'London', tagline: 'City lights by the Thames', image: imageUrls[2], glow: '#a1a1aa' },
  { name: 'Bora Bora', tagline: 'Huts above the lagoon', image: imageUrls[3], glow: '#fb923c' },
  { name: 'Sunset Pier', tagline: 'A slow walk into dusk', image: imageUrls[4], glow: '#ea580c' },
  { name: 'Maldives', tagline: 'An island of your own', image: imageUrls[5], glow: '#d4d4d8' },
  { name: 'Snow Peaks', tagline: 'First light on the ridge', image: imageUrls[6], glow: '#fdba74' },
  { name: 'Alpine Lake', tagline: 'Clear water, tall pines', image: imageUrls[0], glow: '#c2410c' },
];
