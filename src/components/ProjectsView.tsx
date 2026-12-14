'use client';

import React, { useState } from 'react';
import {
  Button,
  Card,
  Col,
  Divider,
  Drawer,
  Image,
  Row,
  Space,
  Table,
  Tag,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckCircleOutlined,
  EnvironmentOutlined,
  ExportOutlined,
  FileImageOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import ArchitecturalPlaceholder from '@/components/ArchitecturalPlaceholder';
import {
  projects,
  type PaymentPlanRow,
  type ProjectItem,
  type ProjectMediaItem,
  type ProjectSlug,
} from '@/data/projects';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

interface ProjectsViewProps {
  projectMediaMap: Record<ProjectSlug, ProjectMediaItem[]>;
}

const paymentColumns: ColumnsType<PaymentPlanRow> = [
  {
    title: 'Category',
    dataIndex: 'category',
    key: 'category',
    render: (text: string) => <strong style={{ color: '#1E293B' }}>{text}</strong>,
  },
  {
    title: 'Size',
    dataIndex: 'size',
    key: 'size',
  },
  {
    title: 'Plan',
    dataIndex: 'planDuration',
    key: 'planDuration',
  },
  {
    title: 'Schedule',
    dataIndex: 'installmentSchedule',
    key: 'installmentSchedule',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => (
      <Tag
        style={{
          margin: 0,
          backgroundColor: '#F7F1E3',
          borderColor: '#E6D8B8',
          color: '#8A6B2D',
        }}
      >
        {status}
      </Tag>
    ),
  },
];

export default function ProjectsView({ projectMediaMap }: ProjectsViewProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const activeMedia = activeProject ? projectMediaMap[activeProject.slug] || [] : [];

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
            Project Showcase
          </div>
          <h1
            className="zm-serif"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
              fontWeight: 600,
              color: '#1E293B',
              margin: '0 0 16px',
            }}
          >
            Housing Societies, Brochures &amp; Payment Plans
          </h1>
          <Space wrap size={8}>
            {projects.map((p) => (
              <Button key={p.slug} href={`#${p.slug}`} size="middle">
                {p.shortName}
              </Button>
            ))}
          </Space>
        </div>
      </section>

      {/* Visual Project Cards */}
      <section className="zm-section-compact zm-surface-alabaster">
        <div className="zm-container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {projects.map((project) => {
              const mediaList = projectMediaMap[project.slug] || [];
              const coverSrc = project.coverImage || mediaList[0]?.src;

              return (
                <div
                  key={project.slug}
                  id={project.slug}
                  style={{ scrollMarginTop: 120 }}
                >
                  <Card
                    style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF' }}
                    styles={{ body: { padding: 24 } }}
                  >
                    <Row gutter={[28, 22]} align="top">
                      {/* Left: Big Visual Photo + Thumbnail Lightbox */}
                      <Col xs={24} lg={10}>
                        <Image.PreviewGroup>
                          {coverSrc ? (
                            <div
                              style={{
                                borderRadius: 6,
                                overflow: 'hidden',
                                border: '1px solid #E2E8F0',
                                backgroundColor: '#FAF9F6',
                              }}
                            >
                              <Image
                                src={coverSrc}
                                alt={project.name}
                                width="100%"
                                height={260}
                                style={{ objectFit: 'cover', display: 'block' }}
                              />
                            </div>
                          ) : (
                            <ArchitecturalPlaceholder
                              title={project.name}
                              subtitle={project.developer}
                              folderHint={project.assetFolder}
                              height={260}
                            />
                          )}

                          {mediaList.length > 0 ? (
                            <Row gutter={[8, 8]} style={{ marginTop: 10 }}>
                              {mediaList.slice(0, 4).map((item) => (
                                <Col key={item.src} span={6}>
                                  <Image
                                    src={item.src}
                                    alt={item.title}
                                    height={64}
                                    width="100%"
                                    style={{
                                      objectFit: 'cover',
                                      borderRadius: 4,
                                      border: '1px solid #E2E8F0',
                                    }}
                                  />
                                </Col>
                              ))}
                            </Row>
                          ) : null}
                        </Image.PreviewGroup>

                        <Button
                          block
                          style={{ marginTop: 12 }}
                          icon={<FileImageOutlined />}
                          onClick={() => setActiveProject(project)}
                        >
                          All Photos &amp; Brochures ({mediaList.length})
                        </Button>
                      </Col>

                      {/* Right: Concise Scannable Specs */}
                      <Col xs={24} lg={14}>
                        <Space wrap size={6} style={{ marginBottom: 8 }}>
                          <Tag
                            style={{
                              margin: 0,
                              backgroundColor: '#F7F1E3',
                              borderColor: '#E6D8B8',
                              color: '#8A6B2D',
                              fontWeight: 600,
                            }}
                          >
                            {project.badge}
                          </Tag>
                          <Tag
                            style={{
                              margin: 0,
                              backgroundColor: '#FAF9F6',
                              borderColor: '#E2E8F0',
                              color: '#475569',
                            }}
                          >
                            {project.developer}
                          </Tag>
                        </Space>

                        <h2
                          className="zm-serif"
                          style={{
                            fontSize: 'clamp(1.45rem, 2.3vw, 1.9rem)',
                            fontWeight: 600,
                            color: '#1E293B',
                            margin: '0 0 6px',
                          }}
                        >
                          {project.name}
                        </h2>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            fontSize: 13.5,
                            color: '#5C768D',
                            marginBottom: 14,
                            fontWeight: 500,
                          }}
                        >
                          <EnvironmentOutlined />
                          <span>{project.locationFull}</span>
                        </div>

                        <Row gutter={[18, 14]} style={{ marginBottom: 18 }}>
                          <Col xs={24} sm={12}>
                            <div
                              style={{
                                fontSize: 11.5,
                                fontWeight: 600,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                color: '#B8934A',
                                marginBottom: 6,
                              }}
                            >
                              Connectivity
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                              {project.connectivity.map((item) => (
                                <div
                                  key={item}
                                  style={{
                                    display: 'flex',
                                    gap: 7,
                                    fontSize: 13,
                                    color: '#1E293B',
                                  }}
                                >
                                  <CheckCircleOutlined
                                    style={{ color: '#5C768D', marginTop: 3, flexShrink: 0 }}
                                  />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </Col>

                          <Col xs={24} sm={12}>
                            <div
                              style={{
                                fontSize: 11.5,
                                fontWeight: 600,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                color: '#B8934A',
                                marginBottom: 6,
                              }}
                            >
                              Key Amenities
                            </div>
                            <Space wrap size={5}>
                              {project.amenities.map((amenity) => (
                                <Tag
                                  key={amenity}
                                  style={{
                                    margin: 0,
                                    backgroundColor: '#FAF9F6',
                                    borderColor: '#E2E8F0',
                                    color: '#334155',
                                    fontSize: 12,
                                  }}
                                >
                                  {amenity}
                                </Tag>
                              ))}
                            </Space>
                          </Col>
                        </Row>

                        <Space wrap size={8}>
                          <Button
                            type="primary"
                            icon={<WhatsAppOutlined />}
                            href={buildWhatsAppLink(project.whatsappMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              backgroundColor: '#1F6E43',
                              borderColor: '#1F6E43',
                            }}
                          >
                            Get Latest Rates
                          </Button>
                          <Button
                            icon={<PhoneOutlined />}
                            href={siteConfig.contact.primaryMobileTel}
                          >
                            Call
                          </Button>
                          {project.officialWebsite ? (
                            <Button
                              icon={<ExportOutlined />}
                              href={project.officialWebsite}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Official Website
                            </Button>
                          ) : null}
                        </Space>
                      </Col>
                    </Row>

                    <Divider style={{ margin: '22px 0 16px', borderColor: '#E2E8F0' }} />

                    <Table<PaymentPlanRow>
                      columns={paymentColumns}
                      dataSource={project.paymentPlanRows}
                      pagination={false}
                      size="small"
                      scroll={{ x: 'max-content' }}
                      bordered
                    />
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brochure & Media Lightbox Drawer */}
      <Drawer
        title={
          activeProject ? (
            <span className="zm-serif" style={{ fontSize: 19, color: '#1E293B' }}>
              {activeProject.name} — Photos &amp; Brochures
            </span>
          ) : null
        }
        open={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        width={680}
      >
        {activeProject ? (
          <div>
            {activeMedia.length > 0 ? (
              <Image.PreviewGroup>
                <Row gutter={[14, 14]}>
                  {activeMedia.map((item) => (
                    <Col key={item.src} xs={24} sm={12}>
                      <Card
                        size="small"
                        style={{ borderColor: '#E2E8F0' }}
                        styles={{ body: { padding: 8 } }}
                      >
                        <Image
                          src={item.src}
                          alt={item.title}
                          width="100%"
                          height={180}
                          style={{ objectFit: 'cover', borderRadius: 4 }}
                        />
                        <div
                          style={{
                            marginTop: 6,
                            fontSize: 12.5,
                            fontWeight: 500,
                            color: '#1E293B',
                          }}
                        >
                          {item.title}
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Image.PreviewGroup>
            ) : (
              <ArchitecturalPlaceholder
                title={activeProject.name}
                folderHint={activeProject.assetFolder}
                height={220}
              />
            )}

            <Divider />

            <Space wrap size={10}>
              <Button
                type="primary"
                icon={<WhatsAppOutlined />}
                href={buildWhatsAppLink(activeProject.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: '#1F6E43', borderColor: '#1F6E43' }}
              >
                Request on WhatsApp
              </Button>
              {activeProject.officialWebsite ? (
                <Button
                  icon={<ExportOutlined />}
                  href={activeProject.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Website
                </Button>
              ) : null}
            </Space>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
