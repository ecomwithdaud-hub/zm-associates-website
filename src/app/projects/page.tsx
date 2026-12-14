import React from 'react';
import type { Metadata } from 'next';
import ProjectsView from '@/components/ProjectsView';
import { getAllProjectMediaMap } from '@/lib/projectAssets';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Detailed overview, connectivity, amenities, brochures, and payment plans for Mangla Greens Housing (MGH Pakistan), Nova Homes (DMB International), Inmol Housing Society, and DHA Lahore.',
};

export default function ProjectsPage() {
  const projectMediaMap = getAllProjectMediaMap();
  return <ProjectsView projectMediaMap={projectMediaMap} />;
}
