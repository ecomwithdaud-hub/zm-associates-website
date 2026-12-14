import React from 'react';
import type { Metadata } from 'next';
import AgenciesView from '@/components/AgenciesView';

export const metadata: Metadata = {
  title: 'Agencies & Partners',
  description:
    'Authorized sales partnerships, developer collaborations (DMB International / Nova Homes, MGH Pakistan, Inmol Housing Society), Al Muhandaseen Engineers & Architects, and dealer inquiries.',
};

export default function AgenciesPage() {
  return <AgenciesView />;
}
