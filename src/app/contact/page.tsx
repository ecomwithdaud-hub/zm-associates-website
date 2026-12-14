import React from 'react';
import type { Metadata } from 'next';
import ContactView from '@/components/ContactView';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact ZM Associates and Chief Executive Muhammad Younas Shahzad at 1st Floor, 126-H, Commercial, DHA, Lahore. Mobile/WhatsApp: 0321-6415160, 0300-8452318.',
};

export default function ContactPage() {
  return <ContactView />;
}
