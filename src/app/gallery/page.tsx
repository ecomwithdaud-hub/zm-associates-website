import React from 'react';
import type { Metadata } from 'next';
import GalleryView from '@/components/GalleryView';
import { getAllGalleryItems } from '@/lib/projectAssets';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Browse official project brochures, payment plans, location maps, and site photographs for MGH Pakistan, Nova Homes, and Inmol Housing Society.',
};

export default function GalleryPage() {
  const items = getAllGalleryItems();
  return <GalleryView items={items} />;
}
