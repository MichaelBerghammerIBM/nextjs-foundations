import { fetchPostBySlug } from '@repo/api/blog';
import { cache } from 'react';

// Dedupes the lookup within a single render: generateMetadata and the page share one call.
export const getPost = cache(fetchPostBySlug);
