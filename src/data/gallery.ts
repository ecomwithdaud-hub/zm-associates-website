export type GalleryTabKey =
  | 'all'
  | 'dha-lahore'
  | 'mgh-pakistan'
  | 'nova-homes'
  | 'inmol-housing'
  | 'general-gallery'
  | 'brochures';

export type GallerySourceKey =
  | 'dha-lahore'
  | 'mgh-pakistan'
  | 'nova-homes'
  | 'inmol-housing'
  | 'general-gallery';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  projectSlug: GallerySourceKey;
  projectName: string;
  category: 'brochure' | 'payment-plan' | 'map' | 'site' | 'event';
  mediaType: 'image' | 'video';
  caption: string;
}

/**
 * Manual gallery entries (optional).
 * All images & videos placed in `/public/projects/dha-lahore/`, `/public/projects/mgh-pakistan/`,
 * `/public/projects/nova-homes/`, `/public/projects/inmol-housing/`, and `/public/projects/Gallery/`
 * are automatically discovered by `src/lib/projectAssets.ts` and merged with this list.
 */
export const staticGalleryItems: GalleryItem[] = [];

export const galleryTabs: { key: GalleryTabKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'dha-lahore', label: 'DHA Lahore' },
  { key: 'mgh-pakistan', label: 'MGH Pakistan' },
  { key: 'nova-homes', label: 'Nova Homes' },
  { key: 'inmol-housing', label: 'Inmol Housing Society' },
  { key: 'general-gallery', label: 'General Gallery & Events' },
  { key: 'brochures', label: 'Brochures & Plans' },
];
