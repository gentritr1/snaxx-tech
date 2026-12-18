import type { ProductId } from '@/config';

// "Still Life": every product has an object on the hero table and a photograph of its own world.
// Positions and colours live in index.css (classes per product id); this is the words and the photos.

export interface World {
  /** The object on the table that stands for the product (the tag's accessible hint). */
  object: string;
  /** The product's photograph (approved export, generated with the studio's approval). */
  photo: string;
  photoAlt: string;
}

export const worlds: Record<ProductId, World> = {
  kiwii: {
    object: 'the table stand',
    photo: 'photo-kiwii',
    photoAlt: 'A sunny café table with a croissant, a latte and a blank frosted table stand, as a hand reaches for the cup.',
  },
  leakscan: {
    object: 'the laptop',
    photo: 'photo-leakscan',
    photoAlt: 'Hands typing on a laptop at a dark desk late at night, lit by a single brass lamp.',
  },
  arrows: {
    object: 'the blue paper plane',
    photo: 'photo-arrows',
    photoAlt: 'A flock of white paper planes sweeping up a sunlit white wall, led by one blue plane.',
  },
  'block-destroy': {
    object: 'the wooden blocks',
    photo: 'photo-block-destroy',
    photoAlt: 'A hand placing a wooden block on top of a stack against an orange backdrop in hard sunlight.',
  },
  'geo-guesser': {
    object: 'the brass globe',
    photo: 'photo-geo-guesser',
    photoAlt: 'A traveller at a mountain viewpoint at sunrise, looking over a misty river valley.',
  },
  fjale: {
    object: 'the letter tiles',
    photo: 'photo-fjale',
    photoAlt: 'Blank wooden letter tiles scattered on red felt beside a Turkish coffee on a brass tray.',
  },
};
