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
    title: 'Plot / Unit Size',
    dataIndex: 'size',
    key: 'size',
  },
  {
    title: 'Plan Structure',
    dataIndex: 'planDuration',
    key: 'planDuration',
  },
  {
    title: 'Booking & Pricing',
    dataIndex: 'bookingInfo',
    key: 'bookingInfo',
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
            Project Showcase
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
            Featured Housing Societies &amp; Payment Plans
          </h1>
          <p
            style={{
              fontSize: 16,
              color: '#475569',
              lineHeight: 1.75,
              maxWidth: 740,
              margin: '0 0 24px',
            }}
          >
            Explore location connectivity, plot categories, amenities, official
            brochures, and installment schedules for our featured projects across
            Lahore and Mangla.
          </p>

          {/* Quick Jump Links */}
          <Space wrap size={10}>
            {projects.map((p) => (
              <Button key={p.slug} href={`#${p.slug}`}>
                {p.shortName}
              </Button>
            ))}
          </Space>
        </div>
      </section>

      {/* Project Sections */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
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
                    style={{
                      borderColor: '#E2E8F0',
                      backgroundColor: '#FFFFFF',
                    }}
                    styles={{ body: { padding: '28px 28px' } }}
                  >
                    <Row gutter={[32, 24]} align="top">
                      {/* Left Visual / Brochure Preview */}
                      <Col xs={24} lg={9}>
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
                              height={250}
                              style={{ objectFit: 'cover' }}
                            />
                          </div>
                        ) : (
                          <ArchitecturalPlaceholder
                            title={project.name}
                            subtitle={project.developer}
                            folderHint={project.assetFolder}
                            height={250}
                          />
                        )}

                        {mediaList.length > 0 ? (
                          <div style={{ marginTop: 12 }}>
                            <Image.PreviewGroup>
                              <Row gutter={[8, 8]}>
                                {mediaList.slice(0, 4).map((item) => (
                                  <Col key={item.src} span={6}>
                                    <Image
                                      src={item.src}
                                      alt={item.title}
                                      height={60}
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
                            </Image.PreviewGroup>
                          </div>
                        ) : null}

                        <div style={{ marginTop: 16 }}>
                          <Button
                            block
                            icon={<FileImageOutlined />}
                            onClick={() => setActiveProject(project)}
                          >
                            Open Brochure &amp; Media Viewer ({mediaList.length})
                          </Button>
                        </div>
                      </Col>

                      {/* Right Details */}
                      <Col xs={24} lg={15}>
                        <Space wrap size={8} style={{ marginBottom: 10 }}>
                          <Tag
                            style={{
                              margin: 0,
                              backgroundColor: '#F7F1E3',
                              borderColor: '#E6D8B8',
                              color: '#8A6B2D',
                              fontWeight: 500,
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
                            fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
                            fontWeight: 600,
                            color: '#1E293B',
                            margin: '0 0 8px',
                          }}
                        >
                          {project.name}
                        </h2>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 8,
                            fontSize: 14,
                            color: '#5C768D',
                            marginBottom: 14,
                            fontWeight: 500,
                          }}
                        >
                          <EnvironmentOutlined style={{ marginTop: 4 }} />
                          <span>{project.locationFull}</span>
                        </div>

                        <p
                          style={{
                            fontSize: 15,
                            color: '#475569',
                            lineHeight: 1.75,
                            marginBottom: 20,
                          }}
                        >
                          {project.overview}
                        </p>

                        <Row gutter={[24, 16]}>
                          <Col xs={24} sm={12}>
                            <div
                              style={{
                                fontSize: 12,
                                fontWeight: 600,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                color: '#B8934A',
                                marginBottom: 8,
                              }}
                            >
                              Location &amp; Connectivity
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                              {project.connectivity.map((item) => (
                                <div
                                  key={item}
                                  style={{
                                    display: 'flex',
                                    gap: 8,
                                    fontSize: 13.5,
                                    color: '#1E293B',
                                  }}
                                >
                                  <CheckCircleOutlined
                                    style={{ color: '#5C768D', marginTop: 4, flexShrink: 0 }}
                                  />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </Col>

                          <Col xs={24} sm={12}>
                            <div
                              style={{
                                fontSize: 12,
                                fontWeight: 600,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                color: '#B8934A',
                                marginBottom: 8,
                              }}
                            >
                              Facilities &amp; Amenities
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                              {project.amenities.map((amenity) => (
                                <div
                                  key={amenity}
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
                                  <span>{amenity}</span>
                                </div>
                              ))}
                            </div>
                          </Col>
                        </Row>

                        <div style={{ marginTop: 22 }}>
                          <Space wrap size={10}>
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
                              Request Latest Price Sheet
                            </Button>
                            <Button
                              icon={<PhoneOutlined />}
                              href={siteConfig.contact.primaryMobileTel}
                            >
                              Call {siteConfig.contact.primaryMobileDisplay}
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
                        </div>
                      </Col>
                    </Row>

                    <Divider style={{ margin: '28px 0 20px', borderColor: '#E2E8F0' }} />

                    {/* Payment Plan & Offerings Table */}
                    <div style={{ marginBottom: 12 }}>
                      <div
                        className="zm-serif"
                        style={{
                          fontSize: 18,
                          fontWeight: 600,
                          color: '#1E293B',
                          marginBottom: 4,
                        }}
                      >
                        Offerings &amp; Payment Plan Overview
                      </div>
                      <div style={{ fontSize: 13.5, color: '#64748B' }}>
                        {project.paymentPlanNote}
                      </div>
                    </div>

                    <Table<PaymentPlanRow>
                      columns={paymentColumns}
                      dataSource={project.paymentPlanRows}
                      pagination={false}
                      size="middle"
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

      {/* Interactive Brochure & Media Drawer */}
      <Drawer
        title={
          activeProject ? (
            <div>
              <div className="zm-serif" style={{ fontSize: 19, color: '#1E293B' }}>
                {activeProject.name}
              </div>
              <div style={{ fontSize: 12.5, color: '#64748B', fontWeight: 400 }}>
                Brochures, Payment Plans &amp; Site Photographs
              </div>
            </div>
          ) : null
        }
        open={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        width={680}
      >
        {activeProject ? (
          <div>
            <p style={{ fontSize: 14.5, color: '#475569', marginBottom: 20 }}>
              {activeProject.overview}
            </p>

            {activeMedia.length > 0 ? (
              <Image.PreviewGroup>
                <Row gutter={[16, 16]}>
                  {activeMedia.map((item) => (
                    <Col key={item.src} xs={24} sm={12}>
                      <Card
                        size="small"
                        style={{ borderColor: '#E2E8F0' }}
                        styles={{ body: { padding: 10 } }}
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
                            marginTop: 8,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <span style={{ fontSize: 13, fontWeight: 500, color: '#1E293B' }}>
                            {item.title}
                          </span>
                          <Tag style={{ margin: 0, fontSize: 11 }}>{item.category}</Tag>
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Image.PreviewGroup>
            ) : (
              <ArchitecturalPlaceholder
                title={`${activeProject.name} Media Ready`}
                subtitle="Drop brochure images, payment plan sheets, location maps, or site photos into this folder and they will automatically appear here with full zoom lightbox."
                folderHint={activeProject.assetFolder}
                height={240}
              />
            )}

            <Divider />

            <Space wrap size={12}>
              <Button
                type="primary"
                icon={<WhatsAppOutlined />}
                href={buildWhatsAppLink(activeProject.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: '#1F6E43', borderColor: '#1F6E43' }}
              >
                Request Brochure on WhatsApp
              </Button>
              <Button
                icon={<PhoneOutlined />}
                href={siteConfig.contact.primaryMobileTel}
              >
                Call {siteConfig.contact.primaryMobileDisplay}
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
