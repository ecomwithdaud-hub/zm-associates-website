import React from 'react';
import type { Metadata } from 'next';
import PropertiesView from '@/components/PropertiesView';
import { getAllProjectMediaMap } from '@/lib/projectAssets';

export const metadata: Metadata = {
  title: 'Properties',
  description:
    'Browse residential plots, commercial plots, plot files, and designer villas across DHA Lahore, MGH Pakistan, Nova Homes, and Inmol Housing Society.',
};

export default function PropertiesPage() {
  const projectMediaMap = getAllProjectMediaMap();
  return <PropertiesView projectMediaMap={projectMediaMap} />;
}
