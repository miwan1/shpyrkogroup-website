import type { ImageMetadata } from 'astro';

type Modules = Record<string, { default: ImageMetadata }>;

const personModules = import.meta.glob('/src/assets/people/*.{jpg,jpeg,png}', {
  eager: true,
}) as Modules;

const facilityModules = import.meta.glob('/src/assets/facilities/*.{jpg,jpeg,png}', {
  eager: true,
}) as Modules;

/** Index modules by filename stem so data files can keep their original `/images/...` strings. */
function indexByStem(modules: Modules) {
  const map = new Map<string, ImageMetadata>();
  for (const [path, mod] of Object.entries(modules)) {
    const stem = path.split('/').pop()!.replace(/\.[^.]+$/, '');
    map.set(stem, mod.default);
  }
  return map;
}

const people = indexByStem(personModules);
const facilities = indexByStem(facilityModules);

function stemOf(path: string | undefined) {
  return path?.split('/').pop()?.replace(/\.[^.]+$/, '');
}

export function personPhoto(path: string | undefined): ImageMetadata | undefined {
  const stem = stemOf(path);
  return stem ? people.get(stem) : undefined;
}

export function facilityImage(path: string | undefined): ImageMetadata | undefined {
  const stem = stemOf(path);
  return stem ? facilities.get(stem) : undefined;
}
