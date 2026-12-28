/**
 * The photo pool.
 *
 * At build time, `pnpm build:photos` walks public/photos/, extracts each
 * JPG's dimensions and average color, and writes photos.manifest.json plus
 * the smaller copies in public/photo-web/ that the page loads.
 * usePhotoShuffle picks from it on the client.
 */

import manifest from './photos.manifest.json';

/** One of the five dominant tones, with the share of the frame it covers. */
export type PaletteTone = { hex: string; share: number };

export type PhotoMeta = {
  file: string;
  /** The 1080px WebP copy the page loads; `file` is the full-size original. */
  src: string;
  w: number;
  h: number;
  aspect: number;
  r: number;
  g: number;
  b: number;
  hue: number;
  sat: number;
  lig: number;
  palette: PaletteTone[];
};

export const PHOTO_MANIFEST: readonly PhotoMeta[] = manifest as PhotoMeta[];

export const POOL_SIZE = PHOTO_MANIFEST.length;

/** Hue-sorted order — what hueRank reads its position from. */
const BY_HUE: readonly PhotoMeta[] = [...PHOTO_MANIFEST].sort((a, b) => a.hue - b.hue);

/** 1-indexed position in the hue sort, so a card can say "33 of 40". */
function hueRank(file: string): number {
  return BY_HUE.findIndex((p) => p.file === file) + 1;
}

/**
 * A single photo cell's assignment. Carries the full metadata rather than
 * just a filename because the card's verso shows this frame's palette and
 * the frame it was paired with — `partner` is the other cell's photo, which
 * is the whole point of the color-band pick.
 */
export type PhotoSlot = { photo: PhotoMeta; partner: PhotoMeta; rank: number };

/** Both cells from one picked pair, each pointing at the other. */
export function toSlots(pair: PhotoMeta[]): PhotoSlot[] {
  const [first, second] = pair;
  if (!first || !second) return [];
  return [
    { photo: first, partner: second, rank: hueRank(first.file) },
    { photo: second, partner: first, rank: hueRank(second.file) },
  ];
}

/**
 * Initial (pre-hydration) slots — first 2 photos from the manifest.
 * Renders on the server and on first client paint so hydration
 * matches; a client-side useEffect then swaps in the seeded selection.
 * Same one-frame swap pattern the old shuffle used.
 */
export const INITIAL_SLOTS: readonly PhotoSlot[] = toSlots([...PHOTO_MANIFEST.slice(0, 2)]);
