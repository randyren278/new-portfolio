import { createHash } from 'node:crypto';

/**
 * The copies of public/photos/ that the page actually loads. Photo slots on
 * phones and desktops are up to about 1044 device px wide, so the short edge
 * is 1080.
 */
export const WEB_DIR = 'photo-web';
export const WEB_EDGE = 1080;
export const WEB_WEBP = { quality: 75, smartSubsample: true, effort: 6 };

/**
 * The name hashes the source photo and the settings above, so changing either
 * gives a new URL. The folder is cached as immutable (next.config.mjs).
 */
export function webName(file, bytes) {
  const hash = createHash('sha256')
    .update(bytes)
    .update(JSON.stringify([WEB_EDGE, WEB_WEBP]))
    .digest('hex')
    .slice(0, 10);
  return file.replace(/\.jpg$/, `-${hash}.webp`);
}
