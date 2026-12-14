'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Button,
  Card,
  Col,
  Empty,
  Input,
  Row,
  Segmented,
  Select,
  Space,
  Tag,
} from 'antd';
import {
  EnvironmentOutlined,
  ReloadOutlined,
  SearchOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import ArchitecturalPlaceholder from '@/components/ArchitecturalPlaceholder';
import {
  categoryOptions,
  properties,
  sizeOptions,
  societyOptions,
  type PlotSize,
  type PropertyCategory,
  type SocietyName,
} from '@/data/properties';
import type { ProjectMediaItem, ProjectSlug } from '@/data/projects';
import { buildWhatsAppLink } from '@/data/siteConfig';

interface PropertiesViewProps {
  projectMediaMap: Record<ProjectSlug, ProjectMediaItem[]>;
}

export default function PropertiesView({ projectMediaMap }: PropertiesViewProps) {
  const [society, setSociety] = useState<'All' | SocietyName>('All');
  const [category, setCategory] = useState<'All' | PropertyCategory>('All');
  const [size, setSize] = useState<'All' | PlotSize>('All');
  const [query, setQuery] = useState('');

  const filteredProperties = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((item) => {
      if (society !== 'All' && item.society !== society) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (size !== 'All' && item.size !== size) return false;
      if (q) {
        const haystack =
          `${item.title} ${item.society} ${item.location} ${item.category} ${item.size}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [society, category, size, query]);

  const resetFilters = () => {
    setSociety('All');
    setCategory('All');
    setSize('All');
    setQuery('');
  };

  return (
    <div>
      {/* Compact Header */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '40px 0 32px',
        }}
      >
        <div className="zm-container">
          <div className="zm-overline" style={{ marginBottom: 8 }}>
            Verified Inventory
          </div>
          <h1
            className="zm-serif"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
              fontWeight: 600,
              color: '#1E293B',
              margin: '0 0 6px',
            }}
          >
            Plots, Files &amp; Designer Villas
          </h1>
          <p style={{ fontSize: 15, color: '#64748B', margin: 0 }}>
            Filter by society, category, or size — tap WhatsApp for today&apos;s rate.
          </p>
        </div>
      </section>

      {/* Filter Bar & Visual Listing Cards */}
      <section className="zm-section-compact zm-surface-alabaster">
        <div className="zm-container">
          <Card
            style={{ borderColor: '#E2E8F0', marginBottom: 24 }}
            styles={{ body: { padding: 16 } }}
          >
            <Row gutter={[12, 12]} align="middle">
              <Col xs={24}>
                <div style={{ overflowX: 'auto', paddingBottom: 2 }}>
                  <Segmented
                    value={society}
                    onChange={(val) => setSociety(val as 'All' | SocietyName)}
                    options={['All', ...societyOptions]}
                  />
                </div>
              </Col>

              <Col xs={24} sm={12} md={8}>
                <Input
                  allowClear
                  prefix={<SearchOutlined style={{ color: '#94A3B8' }} />}
                  placeholder="Search plots, villas, locations..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </Col>

              <Col xs={24} sm={12} md={6}>
                <Select
                  style={{ width: '100%' }}
                  value={category}
                  onChange={(val) => setCategory(val)}
                  options={[
                    { value: 'All', label: 'All Categories' },
                    ...categoryOptions.map((c) => ({ value: c, label: c })),
                  ]}
                />
              </Col>

              <Col xs={24} sm={12} md={6}>
                <Select
                  style={{ width: '100%' }}
                  value={size}
                  onChange={(val) => setSize(val)}
                  options={[
                    { value: 'All', label: 'All Sizes' },
                    ...sizeOptions.map((s) => ({ value: s, label: s })),
                  ]}
                />
              </Col>

              <Col xs={24} sm={12} md={4}>
                <Button block icon={<ReloadOutlined />} onClick={resetFilters}>
                  Reset
                </Button>
              </Col>
            </Row>
          </Card>

          <div
            style={{
              marginBottom: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 13.5,
              color: '#475569',
            }}
          >
            <span>
              <strong style={{ color: '#1E293B' }}>{filteredProperties.length}</strong>{' '}
              properties available
            </span>
            <Link href="/projects" style={{ color: '#5C768D', fontWeight: 500 }}>
              View Payment Plans &amp; Brochures →
            </Link>
          </div>

          {filteredProperties.length === 0 ? (
            <Card style={{ borderColor: '#E2E8F0', padding: '28px 0' }}>
              <Empty description="No properties match your filters.">
                <Button type="primary" onClick={resetFilters}>
                  Show All
                </Button>
              </Empty>
            </Card>
          ) : (
            <Row gutter={[20, 20]}>
              {filteredProperties.map((item, idx) => {
                const whatsappHref = buildWhatsAppLink(
                  `Assalam-o-Alaikum ZM Associates, please share current rate & availability for: ${item.title} (${item.society}, ${item.size}).`,
                );
                const mediaPool = projectMediaMap[item.projectSlug] || [];
                const thumbSrc =
                  mediaPool.length > 0
                    ? mediaPool[idx % mediaPool.length].src
                    : undefined;

                return (
                  <Col key={item.id} xs={24} sm={12} lg={8}>
                    <Card
                      className="zm-card-hover"
                      style={{
                        height: '100%',
                        borderColor: '#E2E8F0',
                        overflow: 'hidden',
                      }}
                      styles={{ body: { padding: 0 } }}
                    >
                      <div style={{ position: 'relative' }}>
                        {thumbSrc ? (
                          <img
                            src={thumbSrc}
                            alt={item.title}
                            style={{
                              width: '100%',
                              height: 180,
                              objectFit: 'cover',
                              display: 'block',
                            }}
                          />
                        ) : (
                          <ArchitecturalPlaceholder
                            title={item.society}
                            subtitle={`${item.size} • ${item.category}`}
                            height={180}
                          />
                        )}
                        <Tag
                          style={{
                            position: 'absolute',
                            top: 10,
                            left: 10,
                            margin: 0,
                            backgroundColor: 'rgba(255, 255, 255, 0.94)',
                            borderColor: '#E2E8F0',
                            color: '#1E293B',
                            fontWeight: 600,
                          }}
                        >
                          {item.society}
                        </Tag>
                        <Tag
                          style={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            margin: 0,
                            backgroundColor: '#F7F1E3',
                            borderColor: '#E6D8B8',
                            color: '#8A6B2D',
                            fontWeight: 600,
                          }}
                        >
                          {item.statusTag}
                        </Tag>
                      </div>

                      <div style={{ padding: 18 }}>
                        <h2
                          className="zm-serif"
                          style={{
                            fontSize: 17.5,
                            fontWeight: 600,
                            color: '#1E293B',
                            margin: '0 0 6px',
                            lineHeight: 1.3,
                          }}
                        >
                          {item.title}
                        </h2>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            fontSize: 12.5,
                            color: '#5C768D',
                            marginBottom: 10,
                          }}
                        >
                          <EnvironmentOutlined />
                          <span
                            style={{
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {item.location}
                          </span>
                        </div>

                        <Space wrap size={5} style={{ marginBottom: 14 }}>
                          <Tag style={{ margin: 0, fontSize: 11.5 }}>{item.category}</Tag>
                          <Tag style={{ margin: 0, fontSize: 11.5 }}>{item.size}</Tag>
                          <Tag style={{ margin: 0, fontSize: 11.5 }}>{item.paymentType}</Tag>
                        </Space>

                        <Button
                          block
                          type="primary"
                          icon={<WhatsAppOutlined />}
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            backgroundColor: '#1F6E43',
                            borderColor: '#1F6E43',
                          }}
                        >
                          Inquire on WhatsApp
                        </Button>
                      </div>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          )}
        </div>
      </section>
    </div>
  );
}
