import type { Metadata } from 'next';

// Local review route: the same live-content bento, with the approved Puff
// entrance. Kept out of search results — it duplicates the home page.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export { default } from '../page';
