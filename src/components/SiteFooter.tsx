'use client';

import React from 'react';
import Link from 'next/link';
import { Col, Divider, Row } from 'antd';
import {
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
  PrinterOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import SocialLinksBar from '@/components/SocialLinksBar';
import { siteConfig } from '@/data/siteConfig';

interface SiteFooterProps {
  hasLogo: boolean;
}

export default function SiteFooter({ hasLogo }: SiteFooterProps) {
  return (
    <footer
      style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E2E8F0',
        paddingTop: 56,
        paddingBottom: 32,
      }}
    >
      <div className="zm-container">
        <Row gutter={[32, 36]}>
          {/* Column 1: Brand & Allied Wing */}
          <Col xs={24} md={10} lg={8}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              {hasLogo ? (
                <img
                  src={siteConfig.brandAssets.logoPath}
                  alt={siteConfig.brandName}
                  style={{ height: 42, width: 'auto', objectFit: 'contain' }}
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
                  style={{ fontSize: 19, fontWeight: 600, color: '#1E293B' }}
                >
                  {siteConfig.brandName}
                </div>
                <div style={{ fontSize: 12, color: '#64748B' }}>
                  {siteConfig.tagline}
                </div>
              </div>
            </div>

            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.7, marginBottom: 16 }}>
              Established real estate consultancy in DHA Lahore dealing in verified
              residential plots, commercial properties, plot files, and designer
              villas across Lahore and Punjab.
            </p>

            <div
              style={{
                padding: '10px 14px',
                backgroundColor: '#FAF9F6',
                border: '1px solid #E2E8F0',
                borderRadius: 6,
                fontSize: 13,
                color: '#475569',
              }}
            >
              <strong style={{ color: '#1E293B' }}>
                {siteConfig.alliedWing.name}
              </strong>{' '}
              — {siteConfig.alliedWing.subtitle}
            </div>
          </Col>

          {/* Column 2: Quick Links */}
          <Col xs={12} sm={12} md={7} lg={4}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#B8934A',
                marginBottom: 14,
              }}
            >
              Navigation
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ fontSize: 14, color: '#475569' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </Col>

          {/* Column 3: Featured Societies */}
          <Col xs={12} sm={12} md={7} lg={5}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#B8934A',
                marginBottom: 14,
              }}
            >
              Featured Societies
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link href="/projects#dha-lahore" style={{ fontSize: 14, color: '#475569' }}>
                DHA Lahore (All Phases)
              </Link>
              <Link href="/projects#mgh-pakistan" style={{ fontSize: 14, color: '#475569' }}>
                Mangla Greens Housing (MGH)
              </Link>
              <Link href="/projects#nova-homes" style={{ fontSize: 14, color: '#475569' }}>
                Nova Homes (DMB International)
              </Link>
              <Link href="/projects#inmol-housing" style={{ fontSize: 14, color: '#475569' }}>
                Inmol Housing Society
              </Link>
            </div>
          </Col>

          {/* Column 4: Direct Contact & Social Links */}
          <Col xs={24} lg={7}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#B8934A',
                marginBottom: 14,
              }}
            >
              DHA Lahore Office
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                fontSize: 14,
                color: '#475569',
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <EnvironmentOutlined style={{ color: '#5C768D', marginTop: 4 }} />
                <span>{siteConfig.contact.officeAddress}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <WhatsAppOutlined style={{ color: '#1F6E43' }} />
                <span>
                  <a
                    href={siteConfig.contact.primaryWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#1E293B', fontWeight: 500 }}
                  >
                    {siteConfig.contact.primaryMobileDisplay}
                  </a>
                  {' | '}
                  <a
                    href={siteConfig.contact.secondaryWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#1E293B', fontWeight: 500 }}
                  >
                    {siteConfig.contact.secondaryMobileDisplay}
                  </a>
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <PhoneOutlined style={{ color: '#5C768D' }} />
                <a href={siteConfig.contact.landlineTel}>
                  Landline: {siteConfig.contact.landlineDisplay}
                </a>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <PrinterOutlined style={{ color: '#5C768D' }} />
                <span>Fax: {siteConfig.contact.faxDisplay}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <MailOutlined style={{ color: '#5C768D' }} />
                <a href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <SocialLinksBar variant="boxed" includeWhatsApp />
            </div>
          </Col>
        </Row>

        <Divider style={{ margin: '32px 0 20px', borderColor: '#E2E8F0' }} />

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            fontSize: 13,
            color: '#64748B',
          }}
        >
          <span>
            © {new Date().getFullYear()} {siteConfig.brandName}. Chief Executive:{' '}
            {siteConfig.chiefExecutive.name}.
          </span>
          <span>1st Floor, 126-H, Commercial, D.H.A., Lahore, Pakistan</span>
        </div>
      </div>

      {/* Bottom spacer on mobile so sticky bar does not overlap footer text */}
      <div className="zm-mobile-bar-spacer" />
    </footer>
  );
}
