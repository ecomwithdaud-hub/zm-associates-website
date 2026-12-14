import React from 'react';
import HomeView from '@/components/HomeView';
import { getAllProjectMediaMap, getBrandAssetStatus } from '@/lib/projectAssets';

export default function HomePage() {
  const projectMediaMap = getAllProjectMediaMap();
  const { hasLogo } = getBrandAssetStatus();
  return <HomeView projectMediaMap={projectMediaMap} hasLogo={hasLogo} />;
}
