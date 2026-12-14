import React from 'react';
import type { Metadata } from 'next';
import AboutView from '@/components/AboutView';
import { getBrandAssetStatus } from '@/lib/projectAssets';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about ZM Associates (DHA Lahore), Chief Executive Muhammad Younas Shahzad, our allied architectural wing Al Muhandaseen, and our Overseas Pakistani investor desk.',
};

export default function AboutPage() {
  const { hasCeoPortrait } = getBrandAssetStatus();
  return <AboutView hasCeoPortrait={hasCeoPortrait} />;
}
