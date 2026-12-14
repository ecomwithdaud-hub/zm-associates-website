import React from 'react';
import type { Metadata } from 'next';
import PropertiesView from '@/components/PropertiesView';

export const metadata: Metadata = {
  title: 'Properties',
  description:
    'Browse residential plots, commercial plots, plot files, and designer villas across DHA Lahore, MGH Pakistan, Nova Homes, and Inmol Housing Society.',
};

export default function PropertiesPage() {
  return <PropertiesView />;
}
