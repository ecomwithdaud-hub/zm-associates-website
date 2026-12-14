'use client';

import React from 'react';
import Link from 'next/link';
import { Button, Card, Col, Row, Space, Tag } from 'antd';
import {
  ArrowRightOutlined,
  BankOutlined,
  CheckCircleOutlined,
  EnvironmentOutlined,
  ExportOutlined,
  GlobalOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import ArchitecturalPlaceholder from '@/components/ArchitecturalPlaceholder';
import { projects, type ProjectMediaItem, type ProjectSlug } from '@/data/projects';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

interface HomeViewProps {
  projectMediaMap: Record<ProjectSlug, ProjectMediaItem[]>;
  hasLogo: boolean;
}

const trustPillars = [
  {
    icon: <SafetyCertificateOutlined style={{ fontSize: 22, color: '#5C768D' }} />,
    title: 'Transparent File & NDC Verification',
    description:
      'Every DHA Lahore plot, allocation file, and society booking is verified at source before token or bayana—protecting buyers from title discrepancies.',
  },
  {
    icon: <EnvironmentOutlined style={{ fontSize: 22, color: '#5C768D' }} />,
    title: 'Grounded DHA Lahore Market Expertise',
    description:
      'Operating from 126-H Commercial, DHA Lahore with real-time phase-wise pricing, commercial yield insight, and direct access to genuine sellers.',
  },
  {
    icon: <GlobalOutlined style={{ fontSize: 22, color: '#5C768D' }} />,
    title: 'Dedicated Overseas Pakistani Advisory',
    description:
      'Structured remote consultation over WhatsApp and phone, document verification, and guided transfer procedures for overseas families and investors.',
  },
  {
    icon: <BankOutlined style={{ fontSize: 22, color: '#5C768D' }} />,
    title: 'Allied Engineering & Architecture',
    description:
      'Supported by Al Muhandaseen (Engineers & Architects) for plot evaluation, architectural design, and construction guidance once you buy.',
  },
];

export default function HomeView({ projectMediaMap, hasLogo }: HomeViewProps) {
  const generalWhatsApp = buildWhatsAppLink(
    'Assalam-o-Alaikum ZM Associates, I would like to schedule a consultation regarding plots and investment opportunities.',
  );

  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          paddingTop: 64,
          paddingBottom: 64,
        }}
      >
        <div className="zm-container">
          <Row gutter={[40, 36]} align="middle">
            <Col xs={24} lg={14}>
              {hasLogo ? (
                <div style={{ marginBottom: 18 }}>
                  <img
                    src={siteConfig.brandAssets.logoPath}
                    alt={siteConfig.brandName}
                    style={{ height: 54, width: 'auto', objectFit: 'contain' }}
                  />
                </div>
              ) : null}
              <div className="zm-overline" style={{ marginBottom: 16 }}>
                DHA Lahore Estate Consultants
              </div>
              <h1
                className="zm-serif"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3.1rem)',
                  fontWeight: 600,
                  color: '#1E293B',
                  lineHeight: 1.18,
                  margin: '0 0 18px',
                }}
              >
                Verified Real Estate Advisory Across DHA Lahore &amp; Key Punjab
                Housing Projects
              </h1>
              <p
                style={{
                  fontSize: 16.5,
                  color: '#475569',
                  lineHeight: 1.75,
                  maxWidth: 620,
                  margin: '0 0 28px',
                }}
              >
                Led by Chief Executive{' '}
                <strong style={{ color: '#1E293B', fontWeight: 600 }}>
                  {siteConfig.chiefExecutive.name}
                </strong>
                , ZM Associates deals in residential plots, commercial spaces, plot
                files, and designer villas across{' '}
                <strong style={{ color: '#1E293B', fontWeight: 500 }}>
                  DHA Lahore, Mangla Greens Housing (MGH Pakistan), Nova Homes, and
                  Inmol Housing Society
                </strong>
                .
              </p>

              {/* Quick Action Bar */}
              <Space wrap size={12}>
                <Button
                  type="primary"
                  size="large"
                  icon={<PhoneOutlined />}
                  href={siteConfig.contact.primaryMobileTel}
                >
                  Call {siteConfig.contact.primaryMobileDisplay}
                </Button>
                <Button
                  size="large"
                  icon={<WhatsAppOutlined />}
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: '#1F6E43',
                    borderColor: '#1F6E43',
                    color: '#FFFFFF',
                  }}
                >
                  WhatsApp Inquiry
                </Button>
                <Link href="/projects">
                  <Button size="large" icon={<ArrowRightOutlined />} iconPosition="end">
                    Explore Projects
                  </Button>
                </Link>
              </Space>

              {/* Core Deal Areas Strip */}
              <div
                style={{
                  marginTop: 32,
                  paddingTop: 22,
                  borderTop: '1px solid #E2E8F0',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#64748B',
                    marginRight: 4,
                  }}
                >
                  Active Deal Areas:
                </span>
                {['DHA Lahore', 'MGH Pakistan', 'Nova Homes', 'Inmol Housing Society'].map(
                  (area) => (
                    <Tag
                      key={area}
                      style={{
                        margin: 0,
                        padding: '3px 10px',
                        borderColor: '#E2E8F0',
                        backgroundColor: '#FAF9F6',
                        color: '#1E293B',
                        fontWeight: 500,
                      }}
                    >
                      {area}
                    </Tag>
                  ),
                )}
              </div>
            </Col>

            {/* Right Architectural Summary Card */}
            <Col xs={24} lg={10}>
              <Card
                style={{
                  backgroundColor: '#FAF9F6',
                  border: '1px solid #E2E8F0',
                }}
                styles={{ body: { padding: 28 } }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 18,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#B8934A',
                    }}
                  >
                    Direct Consultancy Desk
                  </span>
                  <Tag
                    color="default"
                    style={{
                      margin: 0,
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E2E8F0',
                      color: '#475569',
                    }}
                  >
                    DHA Lahore
                  </Tag>
                </div>

                <div
                  className="zm-serif"
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: '#1E293B',
                    marginBottom: 4,
                  }}
                >
                  {siteConfig.chiefExecutive.name}
                </div>
                <div style={{ fontSize: 13.5, color: '#64748B', marginBottom: 20 }}>
                  {siteConfig.chiefExecutive.title} — {siteConfig.brandName}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    padding: '16px 0',
                    borderTop: '1px solid #E2E8F0',
                    borderBottom: '1px solid #E2E8F0',
                    fontSize: 14,
                    color: '#1E293B',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ color: '#64748B' }}>Mobile / WhatsApp</span>
                    <a
                      href={siteConfig.contact.primaryMobileTel}
                      style={{ fontWeight: 600 }}
                    >
                      {siteConfig.contact.primaryMobileDisplay}
                    </a>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ color: '#64748B' }}>Alternate Line</span>
                    <a
                      href={siteConfig.contact.secondaryMobileTel}
                      style={{ fontWeight: 600 }}
                    >
                      {siteConfig.contact.secondaryMobileDisplay}
                    </a>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ color: '#64748B' }}>Office Landline</span>
                    <a href={siteConfig.contact.landlineTel} style={{ fontWeight: 500 }}>
                      {siteConfig.contact.landlineDisplay}
                    </a>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ color: '#64748B' }}>Office</span>
                    <span style={{ textAlign: 'right', fontWeight: 500 }}>
                      126-H, Commercial, D.H.A.
                    </span>
                  </div>
                </div>

                <div style={{ marginTop: 18, fontSize: 13, color: '#475569' }}>
                  Allied Wing:{' '}
                  <strong style={{ color: '#1E293B' }}>
                    {siteConfig.alliedWing.name}
                  </strong>{' '}
                  — {siteConfig.alliedWing.subtitle}
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 16,
              marginBottom: 36,
            }}
          >
            <div>
              <div className="zm-overline" style={{ marginBottom: 10 }}>
                Featured Portfolio
              </div>
              <h2
                className="zm-serif"
                style={{
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                  fontWeight: 600,
                  color: '#1E293B',
                  margin: 0,
                }}
              >
                Featured Societies &amp; Projects
              </h2>
            </div>
            <Link href="/projects">
              <Button icon={<ArrowRightOutlined />} iconPosition="end">
                View All Projects &amp; Payment Plans
              </Button>
            </Link>
          </div>

          <Row gutter={[24, 24]}>
            {projects.map((project) => {
              const discoveredMedia = projectMediaMap[project.slug] || [];
              const coverSrc = project.coverImage || discoveredMedia[0]?.src;

              return (
                <Col key={project.slug} xs={24} md={12}>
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
                        padding: 24,
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                      },
                    }}
                  >
                    <div style={{ marginBottom: 18 }}>
                      {coverSrc ? (
                        <div
                          style={{
                            height: 210,
                            borderRadius: 6,
                            overflow: 'hidden',
                            border: '1px solid #E2E8F0',
                            backgroundColor: '#FAF9F6',
                          }}
                        >
                          <img
                            src={coverSrc}
                            alt={project.name}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                          />
                        </div>
                      ) : (
                        <ArchitecturalPlaceholder
                          title={project.name}
                          subtitle={project.locationShort}
                          folderHint={project.assetFolder}
                          height={200}
                        />
                      )}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 10,
                      }}
                    >
                      <Tag
                        style={{
                          margin: 0,
                          borderColor: '#E6D8B8',
                          backgroundColor: '#F7F1E3',
                          color: '#8A6B2D',
                          fontWeight: 500,
                        }}
                      >
                        {project.badge}
                      </Tag>
                      <span style={{ fontSize: 12.5, color: '#64748B' }}>
                        {project.locationShort}
                      </span>
                    </div>

                    <h3
                      className="zm-serif"
                      style={{
                        fontSize: 22,
                        fontWeight: 600,
                        color: '#1E293B',
                        margin: '0 0 8px',
                      }}
                    >
                      {project.name}
                    </h3>
                    <p
                      style={{
                        fontSize: 14.5,
                        color: '#475569',
                        lineHeight: 1.65,
                        margin: '0 0 16px',
                      }}
                    >
                      {project.summary}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 6,
                        marginBottom: 20,
                        flex: 1,
                      }}
                    >
                      {project.offerings.slice(0, 3).map((offering) => (
                        <div
                          key={offering}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            fontSize: 13.5,
                            color: '#1E293B',
                          }}
                        >
                          <CheckCircleOutlined style={{ color: '#B8934A', fontSize: 13 }} />
                          <span>{offering}</span>
                        </div>
                      ))}
                    </div>

                    <Space wrap size={10}>
                      <Link href={`/projects#${project.slug}`}>
                        <Button type="primary">Project Details</Button>
                      </Link>
                      <Button
                        icon={<WhatsAppOutlined />}
                        href={buildWhatsAppLink(project.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp
                      </Button>
                      {project.officialWebsite ? (
                        <Button
                          icon={<ExportOutlined />}
                          href={project.officialWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Official Site
                        </Button>
                      ) : null}
                    </Space>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </div>
      </section>

      {/* Why Choose ZM Associates */}
      <section className="zm-section zm-surface-white">
        <div className="zm-container">
          <div style={{ maxWidth: 680, marginBottom: 40 }}>
            <div className="zm-overline" style={{ marginBottom: 10 }}>
              Why ZM Associates
            </div>
            <h2
              className="zm-serif"
              style={{
                fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                fontWeight: 600,
                color: '#1E293B',
                margin: '0 0 12px',
              }}
            >
              Measured Guidance Built on Verification &amp; Local Presence
            </h2>
            <p style={{ fontSize: 15.5, color: '#475569', margin: 0 }}>
              Real estate decisions in Lahore require clean paperwork, realistic
              valuation, and direct accountability. Our office in DHA Lahore supports
              buyers and investors at every step.
            </p>
          </div>

          <Row gutter={[24, 24]}>
            {trustPillars.map((pillar) => (
              <Col key={pillar.title} xs={24} sm={12} lg={6}>
                <Card
                  style={{
                    height: '100%',
                    backgroundColor: '#FAF9F6',
                    borderColor: '#E2E8F0',
                  }}
                  styles={{ body: { padding: 24 } }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 6,
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 16,
                    }}
                  >
                    {pillar.icon}
                  </div>
                  <h3
                    className="zm-serif"
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      color: '#1E293B',
                      margin: '0 0 8px',
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: '#475569',
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    {pillar.description}
                  </p>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Direct Consultation CTA Strip */}
      <section className="zm-section-compact zm-surface-alabaster">
        <div className="zm-container">
          <Card
            style={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E2E8F0',
              borderLeft: '4px solid #B8934A',
            }}
            styles={{ body: { padding: '28px 32px' } }}
          >
            <Row gutter={[24, 20]} align="middle" justify="space-between">
              <Col xs={24} lg={15}>
                <div className="zm-overline" style={{ marginBottom: 8 }}>
                  Direct Advisory
                </div>
                <h2
                  className="zm-serif"
                  style={{
                    fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
                    fontWeight: 600,
                    color: '#1E293B',
                    margin: '0 0 6px',
                  }}
                >
                  Looking for Current Rates, File Verification, or Payment Plans?
                </h2>
                <p style={{ fontSize: 14.5, color: '#475569', margin: 0 }}>
                  Speak directly with {siteConfig.chiefExecutive.name} or visit our
                  office at {siteConfig.contact.officeAddress}.
                </p>
              </Col>
              <Col xs={24} lg={9} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Space wrap size={12}>
                  <Button
                    type="primary"
                    size="large"
                    icon={<WhatsAppOutlined />}
                    href={generalWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: '#1F6E43', borderColor: '#1F6E43' }}
                  >
                    WhatsApp Now
                  </Button>
                  <Link href="/contact">
                    <Button size="large">Visit Contact Page</Button>
                  </Link>
                </Space>
              </Col>
            </Row>
          </Card>
        </div>
      </section>
    </div>
  );
}
