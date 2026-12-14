'use client';

import React, { useMemo, useState } from 'react';
import { Button, Card, Col, Divider, Image, Row, Space, Tabs, Tag } from 'antd';
import { PlayCircleOutlined, WhatsAppOutlined } from '@ant-design/icons';
import ArchitecturalPlaceholder from '@/components/ArchitecturalPlaceholder';
import {
  galleryTabs,
  type GalleryItem,
  type GalleryTabKey,
} from '@/data/gallery';
import { buildWhatsAppLink } from '@/data/siteConfig';

interface GalleryViewProps {
  items: GalleryItem[];
}

const emptyHints: Record<
  GalleryTabKey,
  { title: string; subtitle: string; folder: string }
> = {
  all: {
    title: 'Project Media Gallery',
    subtitle: 'Drop images or videos into public/projects/ folders to display them here.',
    folder: '/public/projects/',
  },
  'dha-lahore': {
    title: 'DHA Lahore Media',
    subtitle: 'Add DHA Lahore sector photos, house elevations, or commercial plaza visuals.',
    folder: '/public/projects/dha-lahore/',
  },
  'mgh-pakistan': {
    title: 'Mangla Greens Housing (MGH Pakistan)',
    subtitle: 'Brochures, site photos, roadmaps & payment schedules.',
    folder: '/public/projects/mgh-pakistan/',
  },
  'nova-homes': {
    title: 'Nova Homes (DMB International)',
    subtitle: 'Brochures, 3-yr & 4-yr payment plans, villa elevations & maps.',
    folder: '/public/projects/nova-homes/',
  },
  'inmol-housing': {
    title: 'Inmol Housing Society',
    subtitle: 'Official brochures, payment plans & on-site photography.',
    folder: '/public/projects/inmol-housing/',
  },
  'general-gallery': {
    title: 'General Gallery & Events',
    subtitle: 'Office visits, site inspections, client handovers & project clips.',
    folder: '/public/projects/Gallery/',
  },
  brochures: {
    title: 'Brochures & Payment Plans',
    subtitle: 'Official brochures, maps & payment schedules across all societies.',
    folder: '/public/projects/',
  },
};

export default function GalleryView({ items }: GalleryViewProps) {
  const [activeTab, setActiveTab] = useState<GalleryTabKey>('all');

  const filteredItems = useMemo(() => {
    if (activeTab === 'all') return items;
    if (activeTab === 'brochures') {
      return items.filter(
        (item) =>
          item.mediaType === 'image' &&
          (item.category === 'brochure' ||
            item.category === 'payment-plan' ||
            item.category === 'map'),
      );
    }
    return items.filter((item) => item.projectSlug === activeTab);
  }, [activeTab, items]);

  const imageItems = useMemo(
    () => filteredItems.filter((item) => item.mediaType === 'image'),
    [filteredItems],
  );
  const videoItems = useMemo(
    () => filteredItems.filter((item) => item.mediaType === 'video'),
    [filteredItems],
  );

  const brochureRequestHref = buildWhatsAppLink(
    'Assalam-o-Alaikum ZM Associates, please share official brochures and payment plans on WhatsApp.',
  );

  const tabCount = (key: GalleryTabKey) => {
    if (key === 'all') return items.length;
    if (key === 'brochures') {
      return items.filter(
        (i) =>
          i.mediaType === 'image' &&
          (i.category === 'brochure' ||
            i.category === 'payment-plan' ||
            i.category === 'map'),
      ).length;
    }
    return items.filter((i) => i.projectSlug === key).length;
  };

  return (
    <div>
      {/* Page Header */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '56px 0 40px',
        }}
      >
        <div className="zm-container">
          <div className="zm-overline" style={{ marginBottom: 12 }}>
            Media &amp; Brochures
          </div>
          <h1
            className="zm-serif"
            style={{
              fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
              fontWeight: 600,
              color: '#1E293B',
              margin: '0 0 14px',
            }}
          >
            Project Gallery, Site Visits &amp; Payment Plans
          </h1>
          <p
            style={{
              fontSize: 16,
              color: '#475569',
              lineHeight: 1.75,
              maxWidth: 760,
              margin: 0,
            }}
          >
            Inspect official society brochures, location maps, payment plan
            sheets, site photography, and on-ground video walkthroughs from DHA
            Lahore, MGH Pakistan, Nova Homes, Inmol Housing Society, and our
            general gallery.
          </p>
        </div>
      </section>

      {/* Tabs & Lightbox Grid */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <Tabs
            activeKey={activeTab}
            onChange={(key) => setActiveTab(key as GalleryTabKey)}
            items={galleryTabs.map((tab) => ({
              key: tab.key,
              label: `${tab.label} (${tabCount(tab.key)})`,
            }))}
            style={{ marginBottom: 24 }}
          />

          {filteredItems.length > 0 ? (
            <div>
              {/* Photos Section */}
              {imageItems.length > 0 ? (
                <Image.PreviewGroup>
                  <Row gutter={[20, 20]}>
                    {imageItems.map((item) => (
                      <Col key={item.id} xs={24} sm={12} md={8}>
                        <Card
                          className="zm-card-hover"
                          style={{ borderColor: '#E2E8F0', height: '100%' }}
                          styles={{ body: { padding: 14 } }}
                        >
                          <div
                            style={{
                              borderRadius: 6,
                              overflow: 'hidden',
                              border: '1px solid #E2E8F0',
                              backgroundColor: '#FAF9F6',
                            }}
                          >
                            <Image
                              src={item.src}
                              alt={item.title}
                              width="100%"
                              height={220}
                              style={{ objectFit: 'cover' }}
                            />
                          </div>
                          <div style={{ marginTop: 12 }}>
                            <Space
                              size={6}
                              wrap
                              style={{
                                marginBottom: 6,
                                justifyContent: 'space-between',
                                width: '100%',
                              }}
                            >
                              <Tag
                                style={{
                                  margin: 0,
                                  backgroundColor: '#FAF9F6',
                                  borderColor: '#E2E8F0',
                                  color: '#475569',
                                  fontSize: 11.5,
                                }}
                              >
                                {item.projectName}
                              </Tag>
                              <Tag
                                style={{
                                  margin: 0,
                                  backgroundColor: '#F7F1E3',
                                  borderColor: '#E6D8B8',
                                  color: '#8A6B2D',
                                  fontSize: 11.5,
                                }}
                              >
                                {item.category}
                              </Tag>
                            </Space>
                            <div
                              className="zm-serif"
                              style={{
                                fontSize: 15.5,
                                fontWeight: 600,
                                color: '#1E293B',
                              }}
                            >
                              {item.title}
                            </div>
                          </div>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </Image.PreviewGroup>
              ) : null}

              {/* Videos Section (for .mp4 / .MOV files in Gallery) */}
              {videoItems.length > 0 ? (
                <div style={{ marginTop: imageItems.length > 0 ? 40 : 0 }}>
                  {imageItems.length > 0 ? (
                    <Divider style={{ borderColor: '#E2E8F0', margin: '0 0 28px' }} />
                  ) : null}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 18,
                    }}
                  >
                    <PlayCircleOutlined style={{ fontSize: 18, color: '#B8934A' }} />
                    <h2
                      className="zm-serif"
                      style={{
                        fontSize: 21,
                        fontWeight: 600,
                        color: '#1E293B',
                        margin: 0,
                      }}
                    >
                      Site Walkthroughs &amp; Video Clips ({videoItems.length})
                    </h2>
                  </div>

                  <Row gutter={[20, 20]}>
                    {videoItems.map((item) => (
                      <Col key={item.id} xs={24} sm={12} md={8}>
                        <Card
                          style={{ borderColor: '#E2E8F0', height: '100%' }}
                          styles={{ body: { padding: 14 } }}
                        >
                          <div
                            style={{
                              borderRadius: 6,
                              overflow: 'hidden',
                              border: '1px solid #E2E8F0',
                              backgroundColor: '#1E293B',
                            }}
                          >
                            <video
                              controls
                              preload="metadata"
                              playsInline
                              style={{
                                width: '100%',
                                height: 220,
                                display: 'block',
                                objectFit: 'cover',
                              }}
                            >
                              <source src={item.src} />
                              Your browser does not support embedded video playback.
                            </video>
                          </div>
                          <div style={{ marginTop: 12 }}>
                            <Tag
                              style={{
                                margin: '0 0 6px',
                                backgroundColor: '#FAF9F6',
                                borderColor: '#E2E8F0',
                                color: '#475569',
                                fontSize: 11.5,
                              }}
                            >
                              {item.projectName}
                            </Tag>
                            <div
                              className="zm-serif"
                              style={{
                                fontSize: 15,
                                fontWeight: 600,
                                color: '#1E293B',
                              }}
                            >
                              {item.title}
                            </div>
                          </div>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </div>
              ) : null}
            </div>
          ) : (
            <Card style={{ borderColor: '#E2E8F0' }}>
              <ArchitecturalPlaceholder
                title={emptyHints[activeTab].title}
                subtitle={emptyHints[activeTab].subtitle}
                folderHint={emptyHints[activeTab].folder}
                height={240}
              />
            </Card>
          )}

          {/* Direct Brochure Request Strip */}
          <Card
            style={{
              marginTop: 32,
              borderColor: '#E2E8F0',
              backgroundColor: '#FFFFFF',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <div>
                <div
                  className="zm-serif"
                  style={{ fontSize: 18, fontWeight: 600, color: '#1E293B' }}
                >
                  Need High-Resolution Brochures or Latest Price Sheets on WhatsApp?
                </div>
                <div style={{ fontSize: 14, color: '#64748B', marginTop: 4 }}>
                  Message ZM Associates directly for updated MGH Pakistan, Nova
                  Homes, Inmol Housing Society, and DHA Lahore documentation.
                </div>
              </div>
              <Button
                type="primary"
                icon={<WhatsAppOutlined />}
                href={brochureRequestHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: '#1F6E43', borderColor: '#1F6E43' }}
              >
                Request Brochures on WhatsApp
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
