'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button, Drawer, Space } from 'antd';
import {
  MenuOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
  CloseOutlined,
} from '@ant-design/icons';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';
import SocialLinksBar from '@/components/SocialLinksBar';

interface SiteHeaderProps {
  hasLogo: boolean;
}

export default function SiteHeader({ hasLogo }: SiteHeaderProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    'Assalam-o-Alaikum ZM Associates, I would like to inquire about property opportunities.',
  );

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #E2E8F0',
      }}
    >
      {/* Subtle Top Contact Strip (Desktop) */}
      <div
        className="zm-desktop-only"
        style={{
          backgroundColor: '#FAF9F6',
          borderBottom: '1px solid #E2E8F0',
          fontSize: 12.5,
          color: '#475569',
        }}
      >
        <div
          className="zm-container"
          style={{
            height: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span>
            {siteConfig.contact.officeAddress} &nbsp;•&nbsp; Allied Wing:{' '}
            <strong style={{ color: '#1E293B', fontWeight: 500 }}>
              {siteConfig.alliedWing.name} ({siteConfig.alliedWing.subtitle})
            </strong>
          </span>
          <Space size={16}>
            <a
              href={siteConfig.contact.primaryMobileTel}
              style={{ color: '#1E293B', fontWeight: 500 }}
            >
              {siteConfig.contact.primaryMobileDisplay}
            </a>
            <span style={{ color: '#CBD5E1' }}>|</span>
            <a
              href={siteConfig.contact.secondaryMobileTel}
              style={{ color: '#1E293B', fontWeight: 500 }}
            >
              {siteConfig.contact.secondaryMobileDisplay}
            </a>
            <span style={{ color: '#CBD5E1' }}>|</span>
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
            <span style={{ color: '#CBD5E1' }}>|</span>
            <SocialLinksBar variant="compact" includeWhatsApp={false} />
          </Space>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className="zm-container"
        style={{
          height: 74,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            flexShrink: 0,
          }}
        >
          {hasLogo ? (
            <img
              src={siteConfig.brandAssets.logoPath}
              alt={siteConfig.brandName}
              style={{ height: 46, width: 'auto', objectFit: 'contain' }}
            />
          ) : (
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 4,
                border: '1.5px solid #B8934A',
                backgroundColor: '#FAF9F6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 16,
                letterSpacing: '0.06em',
                color: '#1E293B',
              }}
              className="zm-serif"
            >
              ZM
            </div>
          )}
          <div>
            <div
              className="zm-serif"
              style={{
                fontSize: 19,
                fontWeight: 600,
                color: '#1E293B',
                lineHeight: 1.15,
              }}
            >
              {siteConfig.brandName}
            </div>
            <div
              style={{
                fontSize: 11,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#64748B',
                marginTop: 2,
              }}
            >
              {siteConfig.shortTagline}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          className="zm-desktop-only"
          style={{
            alignItems: 'center',
            gap: 24,
          }}
        >
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`zm-nav-link ${isActive ? 'zm-nav-link-active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="zm-desktop-only" style={{ gap: 10, alignItems: 'center' }}>
          <Button
            icon={<PhoneOutlined />}
            href={siteConfig.contact.primaryMobileTel}
          >
            Call
          </Button>
          <Button
            type="primary"
            icon={<WhatsAppOutlined />}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: '#1F6E43', borderColor: '#1F6E43' }}
          >
            WhatsApp
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="zm-mobile-only" style={{ alignItems: 'center', gap: 8 }}>
          <Button
            type="text"
            aria-label="Open navigation menu"
            icon={<MenuOutlined style={{ fontSize: 20, color: '#1E293B' }} />}
            onClick={() => setDrawerOpen(true)}
          />
        </div>
      </div>

      {/* Collapsible Mobile Drawer */}
      <Drawer
        title={
          <span className="zm-serif" style={{ fontSize: 18, color: '#1E293B' }}>
            {siteConfig.brandName}
          </span>
        }
        placement="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        closeIcon={<CloseOutlined />}
        width={290}
        styles={{
          body: {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 20,
          },
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                style={{
                  padding: '12px 14px',
                  borderRadius: 6,
                  fontSize: 15,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#1E293B' : '#475569',
                  backgroundColor: isActive ? '#FAF9F6' : 'transparent',
                  borderLeft: isActive
                    ? '3px solid #B8934A'
                    : '3px solid transparent',
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div
          style={{
            borderTop: '1px solid #E2E8F0',
            paddingTop: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 4 }}>
            Direct Consultation — {siteConfig.chiefExecutive.name}
          </div>
          <Button
            block
            icon={<PhoneOutlined />}
            href={siteConfig.contact.primaryMobileTel}
          >
            {siteConfig.contact.primaryMobileDisplay}
          </Button>
          <Button
            block
            type="primary"
            icon={<WhatsAppOutlined />}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: '#1F6E43', borderColor: '#1F6E43' }}
          >
            WhatsApp Inquiry
          </Button>
          <div style={{ paddingTop: 6 }}>
            <SocialLinksBar variant="boxed" includeWhatsApp={false} />
          </div>
        </div>
      </Drawer>
    </header>
  );
}
