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
