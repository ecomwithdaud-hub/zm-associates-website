'use client';

import React from 'react';
import Link from 'next/link';
import { Button, Card, Col, Row, Space, Tag } from 'antd';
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
    title: 'Shortlist on WhatsApp',
    detail: 'Share budget, society & plot size.',
  },
  {
    step: '02',
    title: 'Source Verification',
    detail: 'NDC, file status & payment checks before bayana.',
  },
  {
    step: '03',
    title: 'Guided Transfer',
    detail: 'Biometric / POA transfer & official receipts.',
  },
];

export default function AboutView({ hasCeoPortrait }: AboutViewProps) {
  const consultWhatsApp = buildWhatsAppLink(
    'Assalam-o-Alaikum Muhammad Younas Shahzad, I would like to discuss property options with ZM Associates.',
  );

  return (
    <div>
      {/* Leadership Hero — Portrait Front & Center */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '48px 0',
        }}
      >
        <div className="zm-container">
          <Row gutter={[36, 28]} align="middle">
            <Col xs={24} md={9} lg={8}>
              {hasCeoPortrait ? (
                <div
                  style={{
                    borderRadius: 8,
                    overflow: 'hidden',
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#FAF9F6',
                  }}
                >
                  <img
                    src={siteConfig.chiefExecutive.portraitPath}
                    alt={siteConfig.chiefExecutive.name}
                    style={{
                      width: '100%',
                      height: 360,
                      objectFit: 'cover',
                      objectPosition: 'top',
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
                About ZM Associates
              </div>
              <h1
                className="zm-serif"
                style={{
                  fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)',
                  fontWeight: 600,
                  color: '#1E293B',
                  margin: '0 0 6px',
                }}
              >
                {siteConfig.chiefExecutive.name}
              </h1>
              <div
                style={{
                  fontSize: 14.5,
                  fontWeight: 600,
                  color: '#5C768D',
                  marginBottom: 16,
                }}
              >
                {siteConfig.chiefExecutive.title} — {siteConfig.brandName} (DHA Lahore)
              </div>

              <p
                style={{
                  fontSize: 15.5,
                  color: '#475569',
                  lineHeight: 1.7,
                  marginBottom: 20,
                  maxWidth: 640,
                }}
              >
                Trusted DHA Lahore property consultancy dealing in verified
                plots, files, commercial spaces, and villas across DHA Lahore,
                MGH Pakistan, Nova Homes, and Inmol Housing Society.
              </p>

              <Space wrap size={8} style={{ marginBottom: 22 }}>
                {[
                  'DHA Lahore Specialist',
                  'Verified NDC & Files',
                  'Overseas Pakistani Support',
                  'Al Muhandaseen Allied Wing',
                ].map((tag) => (
                  <Tag
                    key={tag}
                    style={{
                      margin: 0,
                      padding: '4px 10px',
                      backgroundColor: '#FAF9F6',
                      borderColor: '#E2E8F0',
                      color: '#1E293B',
                    }}
                  >
                    {tag}
                  </Tag>
                ))}
              </Space>

              <div>
                <Space wrap size={10}>
                  <Button
                    type="primary"
                    icon={<WhatsAppOutlined />}
                    href={consultWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#1F6E43',
                      borderColor: '#1F6E43',
                    }}
                  >
                    WhatsApp {siteConfig.contact.primaryMobileDisplay}
                  </Button>
                  <Button
                    icon={<PhoneOutlined />}
                    href={siteConfig.contact.primaryMobileTel}
                  >
                    Call Direct
                  </Button>
                </Space>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Two Compact Practice Cards */}
      <section className="zm-section-compact zm-surface-alabaster">
        <div className="zm-container">
          <Row gutter={[22, 22]}>
            <Col xs={24} md={12}>
              <Card
                style={{ height: '100%', borderColor: '#E2E8F0' }}
                styles={{ body: { padding: 24 } }}
              >
                <Tag
                  style={{
                    marginBottom: 10,
                    backgroundColor: '#FAF9F6',
                    borderColor: '#E2E8F0',
                    color: '#5C768D',
                  }}
                >
                  Estate Consultants
                </Tag>
                <h2
                  className="zm-serif"
                  style={{ fontSize: 21, fontWeight: 600, margin: '0 0 12px' }}
                >
                  {siteConfig.brandName}
                </h2>
                <Space direction="vertical" size={8}>
                  {[
                    'DHA Lahore residential & commercial deals',
                    'Authorized bookings: MGH Pakistan & Nova Homes',
                    'Transparent pricing & verified transfers',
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
                style={{ height: '100%', borderColor: '#E2E8F0' }}
                styles={{ body: { padding: 24 } }}
              >
                <Tag
                  style={{
                    marginBottom: 10,
                    backgroundColor: '#F7F1E3',
                    borderColor: '#E6D8B8',
                    color: '#8A6B2D',
                  }}
                >
                  Allied Wing
                </Tag>
                <h2
                  className="zm-serif"
                  style={{ fontSize: 21, fontWeight: 600, margin: '0 0 12px' }}
                >
                  {siteConfig.alliedWing.name} — {siteConfig.alliedWing.subtitle}
                </h2>
                <Space direction="vertical" size={8}>
                  {[
                    'Architectural floor plans & modern elevations',
                    'Structural engineering & DHA bylaws compliance',
                    'Construction estimates & site supervision',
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

      {/* Compact Overseas Pakistani Desk */}
      <section className="zm-section-compact zm-surface-white">
        <div className="zm-container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 14,
              marginBottom: 22,
            }}
          >
            <div>
              <div className="zm-overline" style={{ marginBottom: 6 }}>
                Overseas Pakistani Desk
              </div>
              <h2
                className="zm-serif"
                style={{ fontSize: 22, fontWeight: 600, margin: 0 }}
              >
                3-Step Remote Investment Support
              </h2>
            </div>
            <Link href="/contact">
              <Button type="primary" icon={<FileProtectOutlined />}>
                Contact Office
              </Button>
            </Link>
          </div>

          <Row gutter={[20, 20]}>
            {overseasSteps.map((item) => (
              <Col key={item.step} xs={24} md={8}>
                <Card
                  style={{
                    height: '100%',
                    backgroundColor: '#FAF9F6',
                    borderColor: '#E2E8F0',
                  }}
                  styles={{ body: { padding: 20 } }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 6,
                    }}
                  >
                    <span
                      className="zm-serif"
                      style={{ fontSize: 22, fontWeight: 600, color: '#B8934A' }}
                    >
                      {item.step}
                    </span>
                    <span
                      className="zm-serif"
                      style={{ fontSize: 17, fontWeight: 600, color: '#1E293B' }}
                    >
                      {item.title}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, color: '#475569' }}>
                    <GlobalOutlined style={{ color: '#5C768D', marginRight: 6 }} />
                    {item.detail}
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>
    </div>
  );
}
