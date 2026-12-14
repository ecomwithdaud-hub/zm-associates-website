'use client';

import React from 'react';
import { Space } from 'antd';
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
  const items = [
    ...(includeWhatsApp
      ? [
          {
            key: 'whatsapp',
            label: 'WhatsApp',
            url: siteConfig.socialLinks.whatsapp,
            icon: <WhatsAppOutlined />,
          },
        ]
      : []),
    {
      key: 'facebook',
      label: 'Facebook',
      url: siteConfig.socialLinks.facebook,
      icon: <FacebookOutlined />,
    },
    {
      key: 'instagram',
      label: 'Instagram',
      url: siteConfig.socialLinks.instagram,
      icon: <InstagramOutlined />,
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      url: siteConfig.socialLinks.tiktok,
      icon: <TikTokSvgIcon size={variant === 'compact' ? 13 : 14} />,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      url: siteConfig.socialLinks.linkedin,
      icon: <LinkedinOutlined />,
    },
    {
      key: 'youtube',
      label: 'YouTube',
      url: siteConfig.socialLinks.youtube,
      icon: <YoutubeOutlined />,
    },
  ].filter((item) => Boolean(item.url));

  if (variant === 'compact') {
    return (
      <Space size={12}>
        {items.map((item) => (
          <a
            key={item.key}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            style={{
              color: '#475569',
              fontSize: 13.5,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            {item.icon}
          </a>
        ))}
      </Space>
    );
  }

  return (
    <Space size={8} wrap>
      {items.map((item) => (
        <a
          key={item.key}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          style={{
            width: 34,
            height: 34,
            borderRadius: 6,
            border: '1px solid #E2E8F0',
            backgroundColor: '#FAF9F6',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1E293B',
            fontSize: 15,
          }}
        >
          {item.icon}
        </a>
      ))}
    </Space>
  );
}
