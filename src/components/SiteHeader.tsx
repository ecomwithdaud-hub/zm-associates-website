'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button, Drawer } from 'antd';
import {
  CloseOutlined,
  MenuOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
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
        backgroundColor: 'rgba(255, 255, 255, 0.97)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #E2E8F0',
      }}
    >
      {/* Single-Row Top Contact & Social Bar (Desktop) */}
      <div
        className="zm-desktop-only"
        style={{
          backgroundColor: '#FAF9F6',
          borderBottom: '1px solid #E2E8F0',
          fontSize: 12,
          color: '#475569',
        }}
      >
        <div
          className="zm-container"
          style={{
            height: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              fontWeight: 500,
              color: '#334155',
            }}
          >
            {siteConfig.contact.officeAddress}
          </span>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              flexShrink: 0,
            }}
          >
            <a
              href={siteConfig.contact.primaryMobileTel}
              style={{ color: '#1E293B', fontWeight: 600 }}
            >
              {siteConfig.contact.primaryMobileDisplay}
            </a>
            <span style={{ color: '#CBD5E1' }}>|</span>
            <a
              href={siteConfig.contact.secondaryMobileTel}
              style={{ color: '#1E293B', fontWeight: 600 }}
            >
              {siteConfig.contact.secondaryMobileDisplay}
            </a>
            <span style={{ color: '#CBD5E1' }}>|</span>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              style={{ color: '#475569' }}
            >
              {siteConfig.contact.email}
            </a>
            <span style={{ color: '#CBD5E1' }}>|</span>
            <SocialLinksBar variant="compact" includeWhatsApp={false} />
          </div>
        </div>
      </div>

      {/* Single-Row Main Navigation Bar */}
      <div
        className="zm-container"
        style={{
          height: 70,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          whiteSpace: 'nowrap',
        }}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            flexShrink: 0,
          }}
        >
          {hasLogo ? (
            <img
              src={siteConfig.brandAssets.logoPath}
              alt={siteConfig.brandName}
              style={{ height: 50, width: 'auto', objectFit: 'contain' }}
            />
          ) : (
            <div
              className="zm-serif"
              style={{
                width: 40,
                height: 40,
                borderRadius: 4,
                border: '1.5px solid #B8934A',
                backgroundColor: '#FAF9F6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 15,
                color: '#1E293B',
              }}
            >
              ZM
            </div>
          )}
          <div>
            <div
              className="zm-serif"
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: '#1E293B',
                lineHeight: 1.1,
              }}
            >
              {siteConfig.brandName}
            </div>
            <div
              style={{
                fontSize: 10.5,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: '#64748B',
                marginTop: 2,
              }}
            >
              {siteConfig.shortTagline}
            </div>
          </div>
        </Link>

        {/* Desktop Links (One Clean Row) */}
        <nav
          aria-label="Primary Navigation"
          className="zm-desktop-only"
          style={{
            alignItems: 'center',
            gap: 20,
            flexShrink: 0,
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
                style={{ fontSize: 13.5 }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div
          className="zm-desktop-only"
          style={{ gap: 8, alignItems: 'center', flexShrink: 0 }}
        >
          <Button
            size="middle"
            icon={<PhoneOutlined />}
            href={siteConfig.contact.primaryMobileTel}
            style={{ height: 36, paddingInline: 14, fontSize: 13.5 }}
          >
            Call
          </Button>
          <Button
            size="middle"
            type="primary"
            icon={<WhatsAppOutlined />}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              height: 36,
              paddingInline: 14,
              fontSize: 13.5,
              backgroundColor: '#1F6E43',
              borderColor: '#1F6E43',
            }}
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
