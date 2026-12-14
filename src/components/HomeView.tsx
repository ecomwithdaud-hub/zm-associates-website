'use client';

import React from 'react';
import Link from 'next/link';
import { Button, Card, Col, Image, Row, Space, Tag } from 'antd';
import {
  ArrowRightOutlined,
  BankOutlined,
  EnvironmentOutlined,
  ExportOutlined,
  GlobalOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import ArchitecturalPlaceholder from '@/components/ArchitecturalPlaceholder';
import HeroSlideshow from '@/components/HeroSlideshow';
import { projects, type ProjectMediaItem, type ProjectSlug } from '@/data/projects';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';
import type { HeroSlide } from '@/lib/projectAssets';

interface HomeViewProps {
  heroSlides: HeroSlide[];
  projectMediaMap: Record<ProjectSlug, ProjectMediaItem[]>;
  showcasePhotos: { src: string; title: string; label: string }[];
  hasCeoPortrait: boolean;
}

const trustHighlights = [
  {
    icon: <SafetyCertificateOutlined style={{ fontSize: 20, color: '#5C768D' }} />,
    title: 'Verified Files & NDC',
    subtitle: 'Direct verification before every token',
  },
  {
    icon: <EnvironmentOutlined style={{ fontSize: 20, color: '#5C768D' }} />,
    title: 'DHA Lahore Desk',
    subtitle: '126-H Commercial, Phase-wise rates',
  },
  {
    icon: <GlobalOutlined style={{ fontSize: 20, color: '#5C768D' }} />,
    title: 'Overseas Desk',
    subtitle: 'Remote transfer & documentation support',
  },
  {
    icon: <BankOutlined style={{ fontSize: 20, color: '#5C768D' }} />,
    title: 'Al Muhandaseen',
    subtitle: 'Allied architects & civil engineers',
  },
];

export default function HomeView({
  heroSlides,
  projectMediaMap,
  showcasePhotos,
  hasCeoPortrait,
}: HomeViewProps) {
  const generalWhatsApp = buildWhatsAppLink(
    'Assalam-o-Alaikum ZM Associates, I would like current rates and project brochures.',
  );

  return (
    <div>
      {/* Full-Width Responsive Auto-Moving Hero Slideshow */}
      <HeroSlideshow slides={heroSlides} />

      {/* Compact 4-Column Trust Strip */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '24px 0',
        }}
      >
        <div className="zm-container">
          <Row gutter={[20, 16]}>
            {trustHighlights.map((item) => (
              <Col key={item.title} xs={12} md={6}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 6,
                      backgroundColor: '#FAF9F6',
                      border: '1px solid #E2E8F0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: '#1E293B',
                        lineHeight: 1.25,
                      }}
                    >
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12.5, color: '#64748B', marginTop: 2 }}>
                      {item.subtitle}
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Featured Projects — Visual First */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 14,
              marginBottom: 28,
            }}
          >
            <div>
              <div className="zm-overline" style={{ marginBottom: 8 }}>
                Featured Portfolio
              </div>
              <h2
                className="zm-serif"
                style={{
                  fontSize: 'clamp(1.55rem, 2.6vw, 2.1rem)',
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
                All Projects &amp; Plans
              </Button>
            </Link>
          </div>

          <Row gutter={[22, 22]}>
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
                      overflow: 'hidden',
                    }}
                    styles={{ body: { padding: 0 } }}
                  >
                    {/* Large Edge-to-Edge Visual Header */}
                    <div style={{ position: 'relative' }}>
                      {coverSrc ? (
                        <img
                          src={coverSrc}
                          alt={project.name}
                          style={{
                            width: '100%',
                            height: 245,
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      ) : (
                        <ArchitecturalPlaceholder
                          title={project.name}
                          subtitle={project.locationShort}
                          folderHint={project.assetFolder}
                          height={245}
                        />
                      )}
                      <Tag
                        style={{
                          position: 'absolute',
                          top: 14,
                          left: 14,
                          margin: 0,
                          borderColor: '#E6D8B8',
                          backgroundColor: 'rgba(255, 255, 255, 0.94)',
                          color: '#8A6B2D',
                          fontWeight: 600,
                        }}
                      >
                        {project.badge}
                      </Tag>
                    </div>

                    <div style={{ padding: 20 }}>
                      <div
                        style={{
                          fontSize: 12.5,
                          color: '#5C768D',
                          fontWeight: 500,
                          marginBottom: 4,
                        }}
                      >
                        {project.locationShort}
                      </div>
                      <h3
                        className="zm-serif"
                        style={{
                          fontSize: 21,
                          fontWeight: 600,
                          color: '#1E293B',
                          margin: '0 0 12px',
                        }}
                      >
                        {project.name}
                      </h3>

                      <Space wrap size={6} style={{ marginBottom: 16 }}>
                        {project.offerings.slice(0, 3).map((offering) => (
                          <Tag
                            key={offering}
                            style={{
                              margin: 0,
                              backgroundColor: '#FAF9F6',
                              borderColor: '#E2E8F0',
                              color: '#334155',
                              fontSize: 12,
                            }}
                          >
                            {offering}
                          </Tag>
                        ))}
                      </Space>

                      <Space wrap size={8}>
                        <Link href={`/projects#${project.slug}`}>
                          <Button type="primary" size="middle">
                            View Project
                          </Button>
                        </Link>
                        <Button
                          size="middle"
                          icon={<WhatsAppOutlined />}
                          href={buildWhatsAppLink(project.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          WhatsApp
                        </Button>
                        {project.officialWebsite ? (
                          <Button
                            size="middle"
                            icon={<ExportOutlined />}
                            href={project.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Website
                          </Button>
                        ) : null}
                      </Space>
                    </div>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </div>
      </section>

      {/* Pictorial Society & Site Highlights Strip */}
      {showcasePhotos.length > 0 ? (
        <section className="zm-section zm-surface-white">
          <div className="zm-container">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: 14,
                marginBottom: 24,
              }}
            >
              <div>
                <div className="zm-overline" style={{ marginBottom: 8 }}>
                  Visual Gallery
                </div>
                <h2
                  className="zm-serif"
                  style={{
                    fontSize: 'clamp(1.55rem, 2.6vw, 2.1rem)',
                    fontWeight: 600,
                    color: '#1E293B',
                    margin: 0,
                  }}
                >
                  Site Views, Brochures &amp; Highlights
                </h2>
              </div>
              <Link href="/gallery">
                <Button icon={<ArrowRightOutlined />} iconPosition="end">
                  Open Full Gallery
                </Button>
              </Link>
            </div>

            <Image.PreviewGroup>
              <Row gutter={[14, 14]}>
                {showcasePhotos.map((photo) => (
                  <Col key={photo.src} xs={12} sm={8} md={4}>
                    <div
                      style={{
                        borderRadius: 6,
                        overflow: 'hidden',
                        border: '1px solid #E2E8F0',
                        backgroundColor: '#FAF9F6',
                      }}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        width="100%"
                        height={150}
                        style={{ objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                  </Col>
                ))}
              </Row>
            </Image.PreviewGroup>
          </div>
        </section>
      ) : null}

      {/* Compact CEO & Direct Consultation Strip */}
      <section className="zm-section-compact zm-surface-alabaster">
        <div className="zm-container">
          <Card
            style={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E2E8F0',
              borderLeft: '4px solid #B8934A',
            }}
            styles={{ body: { padding: '22px 26px' } }}
          >
            <Row gutter={[20, 18]} align="middle" justify="space-between">
              <Col xs={24} md={15}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  {hasCeoPortrait ? (
                    <img
                      src={siteConfig.chiefExecutive.portraitPath}
                      alt={siteConfig.chiefExecutive.name}
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        objectPosition: 'top',
                        border: '2px solid #E6D8B8',
                        flexShrink: 0,
                      }}
                    />
                  ) : null}
                  <div>
                    <div
                      className="zm-serif"
                      style={{
                        fontSize: 'clamp(1.2rem, 2vw, 1.55rem)',
                        fontWeight: 600,
                        color: '#1E293B',
                      }}
                    >
                      Speak Directly With {siteConfig.chiefExecutive.name}
                    </div>
                    <div style={{ fontSize: 13.5, color: '#64748B', marginTop: 2 }}>
                      Chief Executive • {siteConfig.contact.officeAddress}
                    </div>
                  </div>
                </div>
              </Col>
              <Col
                xs={24}
                md={9}
                style={{ display: 'flex', justifyContent: 'flex-end' }}
              >
                <Space wrap size={10}>
                  <Button
                    type="primary"
                    size="large"
                    icon={<WhatsAppOutlined />}
                    href={generalWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: '#1F6E43', borderColor: '#1F6E43' }}
                  >
                    WhatsApp
                  </Button>
                  <Button
                    size="large"
                    icon={<PhoneOutlined />}
                    href={siteConfig.contact.primaryMobileTel}
                  >
                    {siteConfig.contact.primaryMobileDisplay}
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
