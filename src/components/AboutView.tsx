'use client';

import React from 'react';
import Link from 'next/link';
import { Button, Card, Col, Divider, Row, Space, Tag } from 'antd';
import {
  CheckCircleOutlined,
  CompassOutlined,
  FileProtectOutlined,
  GlobalOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import ArchitecturalPlaceholder from '@/components/ArchitecturalPlaceholder';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

interface AboutViewProps {
  hasCeoPortrait: boolean;
}

const overseasSteps = [
  {
    step: '01',
    title: 'Requirement & Market Shortlisting',
    detail:
      'Share your budget, preferred society (DHA Lahore, MGH Pakistan, Nova Homes, or Inmol Housing), and investment horizon over WhatsApp or phone.',
  },
  {
    step: '02',
    title: 'Independent File & Document Check',
    detail:
      'We verify allocation/affidavit status, NDC clearance, and developer payment records before you commit any funds.',
  },
  {
    step: '03',
    title: 'Guided Transfer & Receipt Documentation',
    detail:
      'End-to-end coordination for biometric/power-of-attorney transfers, payment receipts, and possession handovers with full transparency.',
  },
];

export default function AboutView({ hasCeoPortrait }: AboutViewProps) {
  const consultWhatsApp = buildWhatsAppLink(
    'Assalam-o-Alaikum Muhammad Younas Shahzad, I would like to discuss real estate advisory with ZM Associates.',
  );

  return (
    <div>
      {/* Page Header */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '56px 0',
        }}
      >
        <div className="zm-container">
          <div className="zm-overline" style={{ marginBottom: 12 }}>
            About ZM Associates
          </div>
          <h1
            className="zm-serif"
            style={{
              fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
              fontWeight: 600,
              color: '#1E293B',
              margin: '0 0 14px',
              maxWidth: 780,
            }}
          >
            An Established DHA Lahore Property Consultancy &amp; Allied Architectural
            Practice
          </h1>
          <p
            style={{
              fontSize: 16,
              color: '#475569',
              lineHeight: 1.75,
              maxWidth: 740,
              margin: 0,
            }}
          >
            {siteConfig.brandName} ({siteConfig.tagline}) operates from{' '}
            {siteConfig.contact.officeAddress}, serving residential buyers, commercial
            investors, and overseas Pakistani families with clear documentation and
            grounded market advice.
          </p>
        </div>
      </section>

      {/* Leadership Profile */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <Row gutter={[36, 32]} align="middle">
            <Col xs={24} md={9} lg={8}>
              {hasCeoPortrait ? (
                <div
                  style={{
                    borderRadius: 8,
                    overflow: 'hidden',
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <img
                    src={siteConfig.chiefExecutive.portraitPath}
                    alt={siteConfig.chiefExecutive.name}
                    style={{
                      width: '100%',
                      height: 360,
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </div>
              ) : (
                <ArchitecturalPlaceholder
                  variant="portrait"
                  title={siteConfig.chiefExecutive.name}
                  subtitle={`${siteConfig.chiefExecutive.title}, ${siteConfig.brandName}`}
                  folderHint="/public/brand/ceo-portrait.jpg"
                  height={340}
                />
              )}
            </Col>

            <Col xs={24} md={15} lg={16}>
              <div className="zm-overline" style={{ marginBottom: 10 }}>
                Leadership
              </div>
              <h2
                className="zm-serif"
                style={{
                  fontSize: 'clamp(1.6rem, 2.6vw, 2.15rem)',
                  fontWeight: 600,
                  color: '#1E293B',
                  margin: '0 0 6px',
                }}
              >
                {siteConfig.chiefExecutive.name}
              </h2>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#5C768D',
                  marginBottom: 18,
                }}
              >
                {siteConfig.chiefExecutive.title} — {siteConfig.brandName}
              </div>

              <p
                style={{
                  fontSize: 15.5,
                  color: '#475569',
                  lineHeight: 1.8,
                  marginBottom: 16,
                }}
              >
                {siteConfig.chiefExecutive.bio}
              </p>
              <p
                style={{
                  fontSize: 15.5,
                  color: '#475569',
                  lineHeight: 1.8,
                  marginBottom: 24,
                }}
              >
                Our working principle is straightforward: present verified facts,
                explain both upside and holding timelines honestly, and remain reachable
                long after a transfer is completed.
              </p>

              <Space wrap size={12}>
                <Button
                  type="primary"
                  icon={<PhoneOutlined />}
                  href={siteConfig.contact.primaryMobileTel}
                >
                  {siteConfig.contact.primaryMobileDisplay}
                </Button>
                <Button
                  icon={<WhatsAppOutlined />}
                  href={consultWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: '#1F6E43',
                    borderColor: '#1F6E43',
                    color: '#FFFFFF',
                  }}
                >
                  Message on WhatsApp
                </Button>
              </Space>
            </Col>
          </Row>
        </div>
      </section>

      {/* Two Wings: ZM Associates & Al Muhandaseen */}
      <section className="zm-section zm-surface-white">
        <div className="zm-container">
          <div style={{ maxWidth: 680, marginBottom: 36 }}>
            <div className="zm-overline" style={{ marginBottom: 10 }}>
              Integrated Practice
            </div>
            <h2
              className="zm-serif"
              style={{
                fontSize: 'clamp(1.6rem, 2.6vw, 2.15rem)',
                fontWeight: 600,
                color: '#1E293B',
                margin: 0,
              }}
            >
              Property Consultancy &amp; Architectural Engineering Under One Roof
            </h2>
          </div>

          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Card
                style={{
                  height: '100%',
                  backgroundColor: '#FAF9F6',
                  borderColor: '#E2E8F0',
                }}
                styles={{ body: { padding: 28 } }}
              >
                <Tag
                  style={{
                    marginBottom: 14,
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E2E8F0',
                    color: '#5C768D',
                  }}
                >
                  Estate Consultants
                </Tag>
                <h3
                  className="zm-serif"
                  style={{ fontSize: 22, fontWeight: 600, margin: '0 0 10px' }}
                >
                  {siteConfig.brandName}
                </h3>
                <p style={{ fontSize: 14.5, color: '#475569', lineHeight: 1.75 }}>
                  Specializing in sale, purchase, and investment advisory for
                  residential plots, commercial plots, plot files, and ready houses
                  across DHA Lahore, Mangla Greens Housing (MGH Pakistan), Nova Homes,
                  and Inmol Housing Society.
                </p>
                <Divider style={{ margin: '18px 0', borderColor: '#E2E8F0' }} />
                <Space direction="vertical" size={8}>
                  {[
                    'Verified DHA Lahore resale & file transactions',
                    'Authorized bookings for Nova Homes & MGH Pakistan',
                    'Fair market valuation and negotiation',
                  ].map((point) => (
                    <div
                      key={point}
                      style={{ display: 'flex', gap: 8, fontSize: 14, color: '#1E293B' }}
                    >
                      <CheckCircleOutlined style={{ color: '#B8934A', marginTop: 4 }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </Space>
              </Card>
            </Col>

            <Col xs={24} md={12}>
              <Card
                style={{
                  height: '100%',
                  backgroundColor: '#FAF9F6',
                  borderColor: '#E2E8F0',
                }}
                styles={{ body: { padding: 28 } }}
              >
                <Tag
                  style={{
                    marginBottom: 14,
                    backgroundColor: '#F7F1E3',
                    borderColor: '#E6D8B8',
                    color: '#8A6B2D',
                  }}
                >
                  Allied Wing
                </Tag>
                <h3
                  className="zm-serif"
                  style={{ fontSize: 22, fontWeight: 600, margin: '0 0 10px' }}
                >
                  {siteConfig.alliedWing.name} — {siteConfig.alliedWing.subtitle}
                </h3>
                <p style={{ fontSize: 14.5, color: '#475569', lineHeight: 1.75 }}>
                  {siteConfig.alliedWing.description}
                </p>
                <Divider style={{ margin: '18px 0', borderColor: '#E2E8F0' }} />
                <Space direction="vertical" size={8}>
                  {[
                    'Architectural floor plans & elevation design',
                    'Structural engineering & DHA bylaws compliance',
                    'Construction cost estimates & site supervision',
                  ].map((point) => (
                    <div
                      key={point}
                      style={{ display: 'flex', gap: 8, fontSize: 14, color: '#1E293B' }}
                    >
                      <CompassOutlined style={{ color: '#5C768D', marginTop: 4 }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </Space>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Overseas Pakistani Investor Desk */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <div style={{ maxWidth: 720, marginBottom: 36 }}>
            <div className="zm-overline" style={{ marginBottom: 10 }}>
              Overseas Pakistani Desk
            </div>
            <h2
              className="zm-serif"
              style={{
                fontSize: 'clamp(1.6rem, 2.6vw, 2.15rem)',
                fontWeight: 600,
                color: '#1E293B',
                margin: '0 0 10px',
              }}
            >
              End-to-End Verification &amp; Transfer Support for Overseas Investors
            </h2>
            <p style={{ fontSize: 15, color: '#475569', margin: 0 }}>
              Whether you are based in the UK, UAE, Saudi Arabia, Europe, or North
              America, we manage on-ground verification and documentation so you can
              invest in Lahore and Mangla with clarity.
            </p>
          </div>

          <Row gutter={[24, 24]}>
            {overseasSteps.map((item) => (
              <Col key={item.step} xs={24} md={8}>
                <Card
                  style={{ height: '100%', borderColor: '#E2E8F0' }}
                  styles={{ body: { padding: 24 } }}
                >
                  <div
                    className="zm-serif"
                    style={{
                      fontSize: 28,
                      fontWeight: 600,
                      color: '#B8934A',
                      lineHeight: 1,
                      marginBottom: 14,
                    }}
                  >
                    {item.step}
                  </div>
                  <h3
                    className="zm-serif"
                    style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px' }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 14, color: '#475569', margin: 0, lineHeight: 1.7 }}>
                    {item.detail}
                  </p>
                </Card>
              </Col>
            ))}
          </Row>

          <div
            style={{
              marginTop: 32,
              padding: 24,
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: 8,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <Space size={12}>
              <GlobalOutlined style={{ fontSize: 22, color: '#5C768D' }} />
              <div>
                <div style={{ fontWeight: 600, color: '#1E293B' }}>
                  Need a remote consultation or file verification check?
                </div>
                <div style={{ fontSize: 13.5, color: '#64748B' }}>
                  Reach our DHA Lahore desk on WhatsApp ({siteConfig.contact.primaryMobileIntl}) or email {siteConfig.contact.email}.
                </div>
              </div>
            </Space>
            <Link href="/contact">
              <Button type="primary" icon={<FileProtectOutlined />}>
                Contact Our Office
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
