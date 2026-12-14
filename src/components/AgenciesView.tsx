'use client';

import React from 'react';
import Link from 'next/link';
import { Button, Card, Col, Divider, Row, Space, Tag } from 'antd';
import {
  ApartmentOutlined,
  CheckCircleOutlined,
  CompassOutlined,
  ExportOutlined,
  GlobalOutlined,
  PhoneOutlined,
  TeamOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

interface PartnerItem {
  name: string;
  role: string;
  location: string;
  description: string;
  highlights: string[];
  internalHref?: string;
  internalLabel?: string;
  officialUrl?: string;
  iconType: 'project' | 'portal' | 'architecture';
}

const partners: PartnerItem[] = [
  {
    name: 'DHA Lahore',
    role: 'Core Real Estate Market',
    location: 'Defence Housing Authority, Lahore',
    description:
      'Headquartered at 126-H Commercial, DHA Lahore, ZM Associates deals in verified residential plots, allocation/affidavit files, newly built houses, and commercial spaces across all DHA Lahore phases.',
    highlights: [
      'Direct NDC & title verification before bayana',
      'Phase-wise market valuation across Phases 1–9 Prism',
      'Dedicated transfer support for local & overseas clients',
    ],
    internalHref: '/projects#dha-lahore',
    internalLabel: 'View DHA Portfolio',
    officialUrl: siteConfig.partnerWebsites.dhaLahore,
    iconType: 'project',
  },
  {
    name: 'Mangla Greens Housing (MGH Pakistan)',
    role: 'Authorized Sales Associate — Mangla 1 Core Project',
    location: 'Main GT Road, Mangla Cantt',
    description:
      'Representing 5 Marla, 10 Marla, and 1 Kanal plot files in the lake-facing community adjacent to Mangla Water Resort & Mirpur AJK, with 35-min Islamabad and 90-min Lahore access via upcoming M-13 Motorway.',
    highlights: [
      'Verified plot files with ready utilities (water, electricity, internet)',
      '24/7 gated security & lake-facing living',
      'Balloting & possession updates directly from project management',
    ],
    internalHref: '/projects#mgh-pakistan',
    internalLabel: 'View MGH Project',
    officialUrl: siteConfig.partnerWebsites.mghPakistan,
    iconType: 'project',
  },
  {
    name: 'Nova Homes (DMB International)',
    role: 'Authorized Sales & Marketing Partner',
    location: 'Paandoky, Sue-Asal Road, Ferozepur Road, Lahore',
    description:
      'Direct booking and advisory channel for Nova Homes 3 & 5 Marla residential plots, 2 & 4 Marla commercial plots (4-year installment plan), and 3/5/10 Marla Designer Villas.',
    highlights: [
      'Official 3-Year & 4-Year payment schedules',
      '3 Marla Smart, 5 Marla Executive & 10 Marla Royal Villas',
      'Gated community with school, masjid, park & 24/7 online security',
    ],
    internalHref: '/projects#nova-homes',
    internalLabel: 'View Nova Homes',
    officialUrl: siteConfig.partnerWebsites.novaHomes,
    iconType: 'project',
  },
  {
    name: 'Angan.com',
    role: 'Digital Real Estate Partner',
    location: 'Pakistan Property Platform',
    description:
      'Collaborating with Angan.com to expand verified property visibility and connect genuine buyers and overseas Pakistani investors with authenticated Lahore and Punjab real estate listings.',
    highlights: [
      'Verified listing syndication & digital reach',
      'Transparent property discovery for local & overseas buyers',
      'Direct lead handoff to ZM Associates DHA office',
    ],
    officialUrl: siteConfig.partnerWebsites.angan,
    iconType: 'portal',
  },
  {
    name: 'Ravi Estate',
    role: 'Associated Real Estate Partner',
    location: 'Lahore, Punjab',
    description:
      'Partnering with Ravi Estate on regional property inventory, market intelligence, and collaborative brokerage across prime residential and commercial corridors.',
    highlights: [
      'Expanded inventory network across Lahore',
      'Cooperative buyer-seller matching for verified deals',
      'Shared commitment to transparent documentation',
    ],
    officialUrl: siteConfig.partnerWebsites.raviEstate,
    iconType: 'portal',
  },
  {
    name: 'Inmol Housing Society',
    role: 'Featured Project Consultancy',
    location: 'Lahore, Punjab',
    description:
      'Advisory, file verification, and resale facilitation for residential and investment plots in Inmol Housing Society, Lahore.',
    highlights: [
      'Transparent rate discovery and buyer-seller matching',
      'Document verification before bayana or transfer',
      'Official brochures & site images available on our Projects page',
    ],
    internalHref: '/projects#inmol-housing',
    internalLabel: 'View Inmol Housing',
    iconType: 'project',
  },
  {
    name: 'Al Muhandaseen — Engineers & Architects',
    role: 'Allied Engineering & Architectural Wing',
    location: '1st Floor, 126-H, Commercial, D.H.A., Lahore',
    description:
      'Our in-house allied architectural and engineering practice assisting property buyers with residential design, DHA submission drawings, structural engineering, and construction consultancy.',
    highlights: [
      'Bespoke residential & commercial architecture',
      'DHA Lahore bylaws compliance & structural planning',
      'Turnkey construction advisory & quality supervision',
    ],
    internalHref: '/about',
    internalLabel: 'About Al Muhandaseen',
    iconType: 'architecture',
  },
];

export default function AgenciesView() {
  const dealerWhatsApp = buildWhatsAppLink(
    'Assalam-o-Alaikum ZM Associates, I am a real estate dealer/associate and would like to discuss collaboration opportunities.',
  );

  return (
    <div>
      {/* Page Header */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '56px 0 44px',
        }}
      >
        <div className="zm-container">
          <div className="zm-overline" style={{ marginBottom: 12 }}>
            Agencies &amp; Partners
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
            Official Society Links, Partner Agencies &amp; Allied Engineering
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
            ZM Associates collaborates with established developers, housing
            authorities, real estate platforms, and our allied architectural
            practice to deliver verified property transactions.
          </p>
        </div>
      </section>

      {/* Partner Cards */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <Row gutter={[24, 24]}>
            {partners.map((partner) => (
              <Col key={partner.name} xs={24} md={12}>
                <Card
                  className="zm-card-hover"
                  style={{
                    height: '100%',
                    borderColor: '#E2E8F0',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                  styles={{
                    body: {
                      padding: 26,
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                    },
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 12,
                    }}
                  >
                    <Tag
                      style={{
                        margin: 0,
                        backgroundColor: '#F7F1E3',
                        borderColor: '#E6D8B8',
                        color: '#8A6B2D',
                        fontWeight: 500,
                      }}
                    >
                      {partner.role}
                    </Tag>
                    {partner.iconType === 'architecture' ? (
                      <CompassOutlined style={{ color: '#5C768D', fontSize: 18 }} />
                    ) : partner.iconType === 'portal' ? (
                      <GlobalOutlined style={{ color: '#5C768D', fontSize: 18 }} />
                    ) : (
                      <ApartmentOutlined style={{ color: '#5C768D', fontSize: 18 }} />
                    )}
                  </div>

                  <h2
                    className="zm-serif"
                    style={{
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#1E293B',
                      margin: '0 0 4px',
                    }}
                  >
                    {partner.name}
                  </h2>
                  <div style={{ fontSize: 13, color: '#64748B', marginBottom: 14 }}>
                    {partner.location}
                  </div>

                  <p
                    style={{
                      fontSize: 14.5,
                      color: '#475569',
                      lineHeight: 1.7,
                      marginBottom: 16,
                    }}
                  >
                    {partner.description}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 7,
                      marginBottom: 20,
                      flex: 1,
                    }}
                  >
                    {partner.highlights.map((h) => (
                      <div
                        key={h}
                        style={{
                          display: 'flex',
                          gap: 8,
                          fontSize: 13.5,
                          color: '#1E293B',
                        }}
                      >
                        <CheckCircleOutlined
                          style={{ color: '#B8934A', marginTop: 4, flexShrink: 0 }}
                        />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <Space wrap size={10}>
                    {partner.officialUrl ? (
                      <Button
                        type="primary"
                        icon={<ExportOutlined />}
                        href={partner.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit Official Website
                      </Button>
                    ) : null}
                    {partner.internalHref ? (
                      <Link href={partner.internalHref}>
                        <Button>{partner.internalLabel || 'View Details'}</Button>
                      </Link>
                    ) : null}
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Dealer & Associate Collaboration Inquiry */}
      <section className="zm-section zm-surface-white">
        <div className="zm-container">
          <Card
            style={{
              backgroundColor: '#FAF9F6',
              borderColor: '#E2E8F0',
              borderLeft: '4px solid #5C768D',
            }}
            styles={{ body: { padding: 30 } }}
          >
            <Row gutter={[28, 20]} align="middle">
              <Col xs={24} lg={15}>
                <Space size={10} style={{ marginBottom: 10 }}>
                  <TeamOutlined style={{ fontSize: 20, color: '#5C768D' }} />
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#B8934A',
                    }}
                  >
                    Dealer &amp; Associate Network
                  </span>
                </Space>
                <h2
                  className="zm-serif"
                  style={{
                    fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)',
                    fontWeight: 600,
                    color: '#1E293B',
                    margin: '0 0 10px',
                  }}
                >
                  Partner With ZM Associates on Verified Inventory
                </h2>
                <p
                  style={{
                    fontSize: 14.5,
                    color: '#475569',
                    lineHeight: 1.75,
                    margin: 0,
                  }}
                >
                  We welcome ethical real estate dealers, property advisors, and
                  overseas referral associates looking for direct bookings in Nova
                  Homes, Mangla Greens Housing (MGH Pakistan), Inmol Housing
                  Society, and DHA Lahore resale transactions.
                </p>
              </Col>

              <Col xs={24} lg={9}>
                <Divider className="zm-mobile-only" style={{ margin: '8px 0 16px' }} />
                <Space direction="vertical" style={{ width: '100%' }} size={10}>
                  <Button
                    block
                    type="primary"
                    size="large"
                    icon={<WhatsAppOutlined />}
                    href={dealerWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: '#1F6E43', borderColor: '#1F6E43' }}
                  >
                    Dealer Inquiry on WhatsApp
                  </Button>
                  <Button
                    block
                    size="large"
                    icon={<PhoneOutlined />}
                    href={siteConfig.contact.primaryMobileTel}
                  >
                    Call {siteConfig.contact.primaryMobileDisplay}
                  </Button>
                </Space>
              </Col>
            </Row>
          </Card>
        </div>
      </section>
    </div>
  );
}
