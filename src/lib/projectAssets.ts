import fs from 'fs';
import path from 'path';
import type { GalleryItem, GallerySourceKey } from '@/data/gallery';
import { staticGalleryItems } from '@/data/gallery';
import type { ProjectMediaItem, ProjectSlug } from '@/data/projects';

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.webm']);

const GALLERY_SOURCES: {
  sourceKey: GallerySourceKey;
  folderName: string;
  projectName: string;
  defaultCategory: GalleryItem['category'];
}[] = [
  {
    sourceKey: 'dha-lahore',
    folderName: 'dha-lahore',
    projectName: 'DHA Lahore',
    defaultCategory: 'site',
  },
  {
    sourceKey: 'mgh-pakistan',
    folderName: 'mgh-pakistan',
    projectName: 'Mangla Greens Housing (MGH Pakistan)',
    defaultCategory: 'site',
  },
  {
    sourceKey: 'nova-homes',
    folderName: 'nova-homes',
    projectName: 'Nova Homes',
    defaultCategory: 'brochure',
  },
  {
    sourceKey: 'inmol-housing',
    folderName: 'inmol-housing',
    projectName: 'Inmol Housing Society',
    defaultCategory: 'brochure',
  },
  {
    sourceKey: 'general-gallery',
    folderName: 'Gallery',
    projectName: 'General Gallery & Events',
    defaultCategory: 'event',
  },
];

function publicFileExists(relativePublicPath: string): boolean {
  const cleanRel = relativePublicPath.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', cleanRel);
  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

export function getBrandAssetStatus() {
  return {
    hasLogo: publicFileExists('/brand/zm-logo.png'),
    hasCeoPortrait: publicFileExists('/brand/ceo-portrait.jpg'),
  };
}

function inferMediaCategory(
  filename: string,
  fallback: ProjectMediaItem['category'] = 'site',
): ProjectMediaItem['category'] {
  const lower = filename.toLowerCase();
  if (
    lower.includes('payment') ||
    lower.includes('plan') ||
    lower.includes('price') ||
    lower.includes('rate') ||
    lower.includes('file')
  ) {
    return 'payment-plan';
  }
  if (lower.includes('map') || lower.includes('location') || lower.includes('road')) {
    return 'map';
  }
  if (
    lower.includes('brochure') ||
    lower.includes('flyer') ||
    lower.includes('leaflet') ||
    lower.includes('nova-homes') ||
    lower.includes('inmol')
  ) {
    return 'brochure';
  }
  return fallback;
}

function formatFilenameTitle(filename: string): string {
  const base = filename.replace(/\.[^.]+$/, '');
  if (base.startsWith('AQM') && base.length > 30) {
    return 'Site & Community Highlight Reel';
  }
  return base
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function scanProjectMedia(slug: ProjectSlug): ProjectMediaItem[] {
  const dirPath = path.join(process.cwd(), 'public', 'projects', slug);
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  try {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((entry) => ({
        src: `/projects/${slug}/${encodeURIComponent(entry.name)}`,
        title: formatFilenameTitle(entry.name),
        category: inferMediaCategory(
          entry.name,
          slug === 'nova-homes' || slug === 'inmol-housing' ? 'brochure' : 'site',
        ),
      }));
  } catch {
    return [];
  }
}

export function getAllProjectMediaMap(): Record<ProjectSlug, ProjectMediaItem[]> {
  return {
    'mgh-pakistan': scanProjectMedia('mgh-pakistan'),
    'nova-homes': scanProjectMedia('nova-homes'),
    'inmol-housing': scanProjectMedia('inmol-housing'),
    'dha-lahore': scanProjectMedia('dha-lahore'),
  };
}

export interface HeroSlide {
  id: string;
  desktop: string;
  tablet: string;
  mobile: string;
  alt: string;
}

export function getHeroSlides(): HeroSlide[] {
  const desktopDir = path.join(process.cwd(), 'public', 'Hero Images', 'desktop');
  if (!fs.existsSync(desktopDir)) {
    return [];
  }

  try {
    const files = fs
      .readdirSync(desktopDir, { withFileTypes: true })
      .filter((d) => d.isFile() && IMAGE_EXTENSIONS.has(path.extname(d.name).toLowerCase()))
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b));

    return files.map((file, idx) => {
      const encoded = encodeURIComponent(file);
      return {
        id: `hero-slide-${idx + 1}`,
        desktop: `/Hero%20Images/desktop/${encoded}`,
        tablet: `/Hero%20Images/tablet/${encoded}`,
        mobile: `/Hero%20Images/mobile/${encoded}`,
        alt: `ZM Associates — Featured Real Estate Highlight ${idx + 1}`,
      };
    });
  } catch {
    return [];
  }
}

export function getAllGalleryItems(): GalleryItem[] {
  const discovered: GalleryItem[] = [];

  for (const source of GALLERY_SOURCES) {
    const dirPath = path.join(
      process.cwd(),
      'public',
      'projects',
      source.folderName,
    );
    if (!fs.existsSync(dirPath)) continue;

    try {
      const entries = fs.readdirSync(dirPath, { withFileTypes: true });
      const mediaEntries = entries
        .filter((entry) => {
          if (!entry.isFile()) return false;
          const ext = path.extname(entry.name).toLowerCase();
          return IMAGE_EXTENSIONS.has(ext) || VIDEO_EXTENSIONS.has(ext);
        })
        .sort((a, b) => a.name.localeCompare(b.name));

      for (const entry of mediaEntries) {
        const ext = path.extname(entry.name).toLowerCase();
        const isVideo = VIDEO_EXTENSIONS.has(ext);
        const src = `/projects/${source.folderName}/${encodeURIComponent(entry.name)}`;
        const title = formatFilenameTitle(entry.name);
        const inferred: GalleryItem['category'] =
          source.sourceKey === 'general-gallery'
            ? 'event'
            : inferMediaCategory(
                entry.name,
                source.defaultCategory === 'event' ? 'site' : source.defaultCategory,
              );

        discovered.push({
          id: `${source.sourceKey}-${entry.name}`,
          src,
          title,
          projectSlug: source.sourceKey,
          projectName: source.projectName,
          category: inferred,
          mediaType: isVideo ? 'video' : 'image',
          caption: `${source.projectName} — ${title}`,
        });
      }
    } catch {
      // Ignore unreadable directory
    }
  }

  const seen = new Set(discovered.map((i) => i.src));
  const merged = [...discovered];
  for (const item of staticGalleryItems) {
    if (!seen.has(item.src)) {
      merged.push(item);
    }
  }

  return merged;
}
