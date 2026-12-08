import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const revalidate = false;

// Default multilingual segmentation supports Chinese and Japanese out of the box.
export const { staticGET: GET } = createFromSource(source);
