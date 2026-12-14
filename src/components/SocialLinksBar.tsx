'use client';

import React from 'react';
import {
  FacebookOutlined,
  InstagramOutlined,
  LinkedinOutlined,
  WhatsAppOutlined,
  YoutubeOutlined,
} from '@ant-design/icons';
import { siteConfig } from '@/data/siteConfig';

function TikTokSvgIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

interface SocialLinksBarProps {
  variant?: 'compact' | 'boxed';
  includeWhatsApp?: boolean;
}

export default function SocialLinksBar({
  variant = 'boxed',
  includeWhatsApp = true,
}: SocialLinksBarProps) {
  const tileSize = variant === 'compact' ? 24 : 34;
  const iconSize = variant === 'compact' ? 13 : 16;
  const radius = variant === 'compact' ? 6 : 8;

  const items = [
    ...(includeWhatsApp
      ? [
          {
            key: 'whatsapp',
            label: 'WhatsApp',
            url: siteConfig.socialLinks.whatsapp,
            background: '#25D366',
            icon: <WhatsAppOutlined style={{ fontSize: iconSize }} />,
          },
        ]
      : []),
    {
      key: 'facebook',
      label: 'Facebook',
      url: siteConfig.socialLinks.facebook,
      background: '#1877F2',
      icon: <FacebookOutlined style={{ fontSize: iconSize }} />,
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      url: siteConfig.socialLinks.tiktok,
      background: '#000000',
      icon: <TikTokSvgIcon size={iconSize} />,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      url: siteConfig.socialLinks.linkedin,
      background: '#0A66C2',
      icon: <LinkedinOutlined style={{ fontSize: iconSize }} />,
    },
    {
      key: 'instagram',
      label: 'Instagram',
      url: siteConfig.socialLinks.instagram,
      background:
        'linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
      icon: <InstagramOutlined style={{ fontSize: iconSize }} />,
    },
    {
      key: 'youtube',
      label: 'YouTube',
      url: siteConfig.socialLinks.youtube,
      background: '#FF0000',
      icon: <YoutubeOutlined style={{ fontSize: iconSize }} />,
    },
  ].filter((item) => Boolean(item.url));

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: variant === 'compact' ? 6 : 8,
        flexWrap: 'nowrap',
      }}
    >
      {items.map((item) => (
        <a
          key={item.key}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          style={{
            width: tileSize,
            height: tileSize,
            borderRadius: radius,
            background: item.background,
            color: '#FFFFFF',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'transform 0.16s ease, opacity 0.16s ease',
          }}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
