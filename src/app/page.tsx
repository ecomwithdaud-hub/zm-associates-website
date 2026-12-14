import React from 'react';
import HomeView from '@/components/HomeView';
import {
  getAllGalleryItems,
  getAllProjectMediaMap,
  getBrandAssetStatus,
  getHeroSlides,
} from '@/lib/projectAssets';

export default function HomePage() {
  const heroSlides = getHeroSlides();
  const projectMediaMap = getAllProjectMediaMap();
  const { hasCeoPortrait } = getBrandAssetStatus();

  const galleryImages = getAllGalleryItems().filter(
    (item) => item.mediaType === 'image',
  );
  const showcasePhotos = galleryImages.slice(0, 6).map((item) => ({
    src: item.src,
    title: item.title,
    label: item.projectName,
  }));

  return (
    <HomeView
      heroSlides={heroSlides}
      projectMediaMap={projectMediaMap}
      showcasePhotos={showcasePhotos}
      hasCeoPortrait={hasCeoPortrait}
    />
  );
}
