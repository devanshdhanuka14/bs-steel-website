// Stock photos are optional. Drop a file with one of these names into
// src/assets/photos/ and it appears on the site at the next build:
//   stock-bandsaw.jpg  (cutting section)
//   stock-gears.jpg    (other steels section)
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/stock-*.{jpg,jpeg,png,webp}', { eager: true });

export function stockPhoto(name: string): ImageMetadata | undefined {
  const key = Object.keys(files).find((k) => k.includes(`/stock-${name}.`));
  return key ? files[key].default : undefined;
}

import blocks from '../assets/photos/doosan-blocks.jpg';
import p1 from '../assets/photos/process-1-melting.jpg';
import p2 from '../assets/photos/process-2-degassing.jpg';
import p3 from '../assets/photos/process-3-esr.jpg';
import p4 from '../assets/photos/process-4-heating.jpg';
import p5 from '../assets/photos/process-5-forging.jpg';
import p6 from '../assets/photos/process-6-heat-treatment.jpg';
import p7 from '../assets/photos/process-7-inspection.jpg';

// Photos on the Doosan product cards.
export const cardPhoto: Record<string, { img: ImageMetadata; at: string }> = {
  'hp4a-d1': { img: p6, at: '62% 50%' },
  'hp4ma-d2': { img: blocks, at: '50% 38%' },
  'hp4ma-d2-hh': { img: p5, at: '40% 50%' },
  dpx1: { img: p3, at: '50% 40%' },
};

// How Doosan makes the steel.
export const steps = [
  { img: p1, at: '45% 50%', text: 'Melting', detail: 'The steel is melted and its chemistry is set.' },
  { img: p2, at: '80% 50%', text: 'Vacuum degassing', detail: 'Gases such as hydrogen are drawn out under vacuum.' },
  { img: p3, at: '50% 50%', text: 'Remelting (ESR)', detail: 'DPX1 is melted a second time to make it cleaner.' },
  { img: p4, at: '45% 50%', text: 'Heating', detail: 'The steel is heated until it can be forged.' },
  { img: p5, at: '40% 50%', text: 'Forging', detail: 'Presses of 4,200 and 13,000 tons shape the block.' },
  { img: p6, at: '55% 50%', text: 'Heat treatment', detail: 'The block is hardened and tempered at the plant.' },
  { img: p7, at: '50% 50%', text: 'Testing and inspection', detail: 'The steel is tested and inspected before it is sent out.' },
];
