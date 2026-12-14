'use client';

import React from 'react';
import { PhoneOutlined, WhatsAppOutlined } from '@ant-design/icons';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

export default function MobileQuickBar() {
  const whatsappHref = buildWhatsAppLink(
    'Assalam-o-Alaikum ZM Associates, I would like to inquire about plots and projects.',
  );

  return (
    <div
      className="zm-mobile-only"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 99,
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E2E8F0',
        padding: '10px 14px',
        gap: 10,
        boxShadow: '0 -4px 16px rgba(30, 41, 59, 0.06)',
      }}
    >
      <a
        href={siteConfig.contact.primaryMobileTel}
        style={{
          flex: 1,
          height: 44,
          borderRadius: 6,
          border: '1px solid #5C768D',
          backgroundColor: '#FFFFFF',
          color: '#1E293B',
          fontWeight: 600,
          fontSize: 14,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <PhoneOutlined style={{ color: '#5C768D' }} />
        Call Now
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          flex: 1,
          height: 44,
          borderRadius: 6,
          backgroundColor: '#1F6E43',
          color: '#FFFFFF',
          fontWeight: 600,
          fontSize: 14,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <WhatsAppOutlined />
        WhatsApp
      </a>
    </div>
  );
}
