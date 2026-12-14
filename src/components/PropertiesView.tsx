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
  CheckCircleOutlined,
  EnvironmentOutlined,
  ReloadOutlined,
  SearchOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import {
  categoryOptions,
  properties,
  sizeOptions,
  societyOptions,
  type PlotSize,
  type PropertyCategory,
  type SocietyName,
} from '@/data/properties';
import { buildWhatsAppLink } from '@/data/siteConfig';

export default function PropertiesView() {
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
          `${item.title} ${item.society} ${item.location} ${item.category} ${item.size} ${item.description}`.toLowerCase();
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
            Verified Inventory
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
            Available Plots, Files &amp; Designer Villas
          </h1>
          <p
            style={{
              fontSize: 16,
              color: '#475569',
              lineHeight: 1.75,
              maxWidth: 720,
              margin: 0,
            }}
          >
            Filter active residential plots, commercial plots, plot files, and
            villas across DHA Lahore, MGH Pakistan, Nova Homes, and Inmol Housing
            Society. Click any listing to request current pricing directly on
            WhatsApp.
          </p>
        </div>
      </section>

      {/* Filter Bar & Grid */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <Card
            style={{
              borderColor: '#E2E8F0',
              marginBottom: 28,
            }}
            styles={{ body: { padding: 20 } }}
          >
            <Row gutter={[16, 16]} align="middle">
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
                  placeholder="Search by keyword, location, or villa..."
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
                    { value: 'All', label: 'All Plot Sizes' },
                    ...sizeOptions.map((s) => ({ value: s, label: s })),
                  ]}
                />
              </Col>

              <Col xs={24} sm={12} md={4}>
                <Button
                  block
                  icon={<ReloadOutlined />}
                  onClick={resetFilters}
                >
                  Reset
                </Button>
              </Col>
            </Row>
          </Card>

          <div
            style={{
              marginBottom: 18,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 14,
              color: '#475569',
            }}
          >
            <span>
              Showing <strong style={{ color: '#1E293B' }}>{filteredProperties.length}</strong>{' '}
              {filteredProperties.length === 1 ? 'listing' : 'listings'}
            </span>
            <Link href="/projects" style={{ color: '#5C768D', fontWeight: 500 }}>
              View Society Payment Plans &amp; Brochures →
            </Link>
          </div>

          {filteredProperties.length === 0 ? (
            <Card style={{ borderColor: '#E2E8F0', padding: '32px 0' }}>
              <Empty
                description="No properties match your current filters."
              >
                <Button type="primary" onClick={resetFilters}>
                  Show All Properties
                </Button>
              </Empty>
            </Card>
          ) : (
            <Row gutter={[24, 24]}>
              {filteredProperties.map((item) => {
                const whatsappHref = buildWhatsAppLink(
                  `Assalam-o-Alaikum ZM Associates, I would like current price and availability details for: ${item.title} (${item.society}, ${item.size}).`,
                );

                return (
                  <Col key={item.id} xs={24} md={12} lg={8}>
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
                          padding: 22,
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
                          gap: 8,
                          marginBottom: 12,
                        }}
                      >
                        <Tag
                          style={{
                            margin: 0,
                            backgroundColor: '#FAF9F6',
                            borderColor: '#E2E8F0',
                            color: '#1E293B',
                            fontWeight: 500,
                          }}
                        >
                          {item.society}
                        </Tag>
                        <Tag
                          style={{
                            margin: 0,
                            backgroundColor: '#F7F1E3',
                            borderColor: '#E6D8B8',
                            color: '#8A6B2D',
                            fontWeight: 500,
                          }}
                        >
                          {item.statusTag}
                        </Tag>
                      </div>

                      <h2
                        className="zm-serif"
                        style={{
                          fontSize: 19,
                          fontWeight: 600,
                          color: '#1E293B',
                          margin: '0 0 8px',
                          lineHeight: 1.35,
                        }}
                      >
                        {item.title}
                      </h2>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 6,
                          fontSize: 13,
                          color: '#5C768D',
                          marginBottom: 12,
                        }}
                      >
                        <EnvironmentOutlined style={{ marginTop: 3, flexShrink: 0 }} />
                        <span>{item.location}</span>
                      </div>

                      <Space wrap size={6} style={{ marginBottom: 12 }}>
                        <Tag style={{ margin: 0 }}>{item.category}</Tag>
                        <Tag style={{ margin: 0 }}>{item.size}</Tag>
                        <Tag style={{ margin: 0 }}>{item.paymentType}</Tag>
                      </Space>

                      <p
                        style={{
                          fontSize: 14,
                          color: '#475569',
                          lineHeight: 1.65,
                          margin: '0 0 14px',
                        }}
                      >
                        {item.description}
                      </p>

                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 5,
                          marginBottom: 18,
                          flex: 1,
                        }}
                      >
                        {item.highlights.map((h) => (
                          <div
                            key={h}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 7,
                              fontSize: 13,
                              color: '#1E293B',
                            }}
                          >
                            <CheckCircleOutlined style={{ color: '#B8934A', fontSize: 12 }} />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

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
