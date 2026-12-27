// Runs before every build: a photo without an up-to-date web copy must not ship.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { WEB_DIR, webName } from './photo-web.mjs';

const at = (path) => new URL(`../${path}`, import.meta.url);
const hint = 'photos changed: run `pnpm build:photos` and commit the result';
const photos = readdirSync(at('public/photos/'))
  .filter((f) => /\.jpe?g$/i.test(f))
  .sort();
const names = photos.map((f) => webName(f, readFileSync(at(`public/photos/${f}`))));

test('the manifest lists every photo with its current web copy', () => {
  const manifest = JSON.parse(readFileSync(at('src/bento/photos.manifest.json'), 'utf8'));
  assert.deepEqual(
    manifest.map((p) => [p.file, p.src]),
    photos.map((f, i) => [f, `/${WEB_DIR}/${names[i]}`]),
    hint,
  );
});

test('every web copy is present and complete, with none left over', () => {
  const copies = readdirSync(at(`public/${WEB_DIR}/`)).filter((f) => f.endsWith('.webp'));
  assert.deepEqual(copies.sort(), names, hint);
  for (const name of names) {
    const bytes = readFileSync(at(`public/${WEB_DIR}/${name}`));
    assert.equal(bytes.toString('latin1', 8, 12), 'WEBP', `${name} is not a WebP; ${hint}`);
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, `${name} is truncated; ${hint}`);
  }
});
