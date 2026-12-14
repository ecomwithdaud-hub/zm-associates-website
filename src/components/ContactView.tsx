'use client';

import React, { useState } from 'react';
import {
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  Result,
  Row,
  Select,
  Space,
} from 'antd';
import {
  ClockCircleOutlined,
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
  PrinterOutlined,
  SendOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import { sizeOptions, societyOptions } from '@/data/properties';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';
import SocialLinksBar from '@/components/SocialLinksBar';

interface InquiryFormValues {
  name: string;
  phone: string;
  society: string;
  plotSize: string;
  message?: string;
}

export default function ContactView() {
  const [form] = Form.useForm<InquiryFormValues>();
  const [submittedValues, setSubmittedValues] =
    useState<InquiryFormValues | null>(null);

  const buildInquiryMessage = (values: InquiryFormValues) => {
    const lines = [
      'Assalam-o-Alaikum ZM Associates,',
      `Name: ${values.name}`,
      `Phone/WhatsApp: ${values.phone}`,
      `Interested Society: ${values.society}`,
      `Preferred Plot Size: ${values.plotSize}`,
    ];
    if (values.message?.trim()) {
      lines.push(`Message: ${values.message.trim()}`);
    }
    return lines.join('\n');
  };

  const handleFormFinish = (values: InquiryFormValues) => {
    setSubmittedValues(values);
  };

  const handleDirectWhatsAppSubmit = async () => {
    try {
      const values = await form.validateFields();
      const url = buildWhatsAppLink(buildInquiryMessage(values));
      window.open(url, '_blank', 'noopener,noreferrer');
      setSubmittedValues(values);
    } catch {
      // Ant Design Form highlights missing fields automatically
    }
  };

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
            Contact ZM Associates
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
            Visit Our DHA Lahore Office or Reach Us Directly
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
            Connect directly with Chief Executive{' '}
            <strong style={{ color: '#1E293B', fontWeight: 600 }}>
              {siteConfig.chiefExecutive.name}
            </strong>{' '}
            for verified DHA Lahore listings, MGH Pakistan plot files, Nova Homes
            installment plans, and Inmol Housing Society inquiries.
          </p>
        </div>
      </section>

      {/* Contact Cards + Inquiry Form */}
      <section className="zm-section zm-surface-alabaster">
        <div className="zm-container">
          <Row gutter={[28, 28]} align="top">
            {/* Left Column: Complete Contact Cards */}
            <Col xs={24} lg={10}>
              <Space direction="vertical" size={18} style={{ width: '100%' }}>
                <Card
                  style={{
                    borderColor: '#E2E8F0',
                    borderTop: '3px solid #B8934A',
                  }}
                  styles={{ body: { padding: 24 } }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#B8934A',
                      marginBottom: 6,
                    }}
                  >
                    Chief Executive
                  </div>
                  <div
                    className="zm-serif"
                    style={{
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#1E293B',
                      marginBottom: 16,
                    }}
                  >
                    {siteConfig.chiefExecutive.name}
                  </div>

                  <Space direction="vertical" size={12} style={{ width: '100%' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <span style={{ color: '#64748B', fontSize: 14 }}>
                        <WhatsAppOutlined style={{ color: '#1F6E43', marginRight: 8 }} />
                        Mobile / WhatsApp 1
                      </span>
                      <a
                        href={siteConfig.contact.primaryWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontWeight: 600, color: '#1E293B' }}
                      >
                        {siteConfig.contact.primaryMobileDisplay}
                      </a>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <span style={{ color: '#64748B', fontSize: 14 }}>
                        <WhatsAppOutlined style={{ color: '#1F6E43', marginRight: 8 }} />
                        Mobile / WhatsApp 2
                      </span>
                      <a
                        href={siteConfig.contact.secondaryWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontWeight: 600, color: '#1E293B' }}
                      >
                        {siteConfig.contact.secondaryMobileDisplay}
                      </a>
                    </div>

                    <Divider style={{ margin: '6px 0', borderColor: '#E2E8F0' }} />

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <span style={{ color: '#64748B', fontSize: 14 }}>
                        <PhoneOutlined style={{ color: '#5C768D', marginRight: 8 }} />
                        Landline
                      </span>
                      <a
                        href={siteConfig.contact.landlineTel}
                        style={{ fontWeight: 500, color: '#1E293B' }}
                      >
                        {siteConfig.contact.landlineDisplay}
                      </a>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <span style={{ color: '#64748B', fontSize: 14 }}>
                        <PrinterOutlined style={{ color: '#5C768D', marginRight: 8 }} />
                        Fax
                      </span>
                      <span style={{ fontWeight: 500, color: '#1E293B' }}>
                        {siteConfig.contact.faxDisplay}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <span style={{ color: '#64748B', fontSize: 14 }}>
                        <MailOutlined style={{ color: '#5C768D', marginRight: 8 }} />
                        Email
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        style={{ fontWeight: 500, color: '#1E293B' }}
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </Space>
                </Card>

                <Card
                  style={{ borderColor: '#E2E8F0' }}
                  styles={{ body: { padding: 24 } }}
                >
                  <div
                    style={{
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start',
                      marginBottom: 14,
                    }}
                  >
                    <EnvironmentOutlined
                      style={{ fontSize: 18, color: '#5C768D', marginTop: 3 }}
                    />
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          color: '#1E293B',
                          marginBottom: 4,
                        }}
                      >
                        Office Address
                      </div>
                      <div style={{ fontSize: 14.5, color: '#475569' }}>
                        {siteConfig.contact.officeAddress}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start',
                      marginBottom: 16,
                    }}
                  >
                    <ClockCircleOutlined
                      style={{ fontSize: 18, color: '#5C768D', marginTop: 3 }}
                    />
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          color: '#1E293B',
                          marginBottom: 4,
                        }}
                      >
                        Office Hours
                      </div>
                      <div style={{ fontSize: 14, color: '#475569' }}>
                        {siteConfig.contact.officeHours}
                      </div>
                    </div>
                  </div>

                  <Button
                    block
                    href={siteConfig.contact.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                  </Button>
                </Card>

                <Card
                  style={{ borderColor: '#E2E8F0' }}
                  styles={{ body: { padding: 24 } }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#B8934A',
                      marginBottom: 8,
                    }}
                  >
                    Official Channels
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: '#475569',
                      marginBottom: 14,
                    }}
                  >
                    Follow ZM Associates for site updates, project launches, and
                    DHA Lahore market briefings.
                  </div>
                  <SocialLinksBar variant="boxed" includeWhatsApp />
                </Card>
              </Space>
            </Col>

            {/* Right Column: Inquiry Form */}
            <Col xs={24} lg={14}>
              <Card
                style={{ borderColor: '#E2E8F0' }}
                styles={{ body: { padding: 28 } }}
              >
                <div className="zm-overline" style={{ marginBottom: 8 }}>
                  Direct Inquiry
                </div>
                <h2
                  className="zm-serif"
                  style={{
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#1E293B',
                    margin: '0 0 6px',
                  }}
                >
                  Send Your Requirement
                </h2>
                <p style={{ fontSize: 14.5, color: '#64748B', marginBottom: 24 }}>
                  Submit your inquiry below or send it directly as a pre-formatted
                  WhatsApp message to {siteConfig.contact.primaryMobileDisplay}.
                </p>

                {submittedValues ? (
                  <Result
                    status="success"
                    title="Inquiry Prepared"
                    subTitle={`Thank you, ${submittedValues.name}. Your inquiry for ${submittedValues.society} (${submittedValues.plotSize}) is ready. For the fastest response, send it directly to our WhatsApp desk.`}
                    extra={[
                      <Button
                        key="wa"
                        type="primary"
                        icon={<WhatsAppOutlined />}
                        href={buildWhatsAppLink(buildInquiryMessage(submittedValues))}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          backgroundColor: '#1F6E43',
                          borderColor: '#1F6E43',
                        }}
                      >
                        Send via WhatsApp Now
                      </Button>,
                      <Button
                        key="reset"
                        onClick={() => {
                          setSubmittedValues(null);
                          form.resetFields();
                        }}
                      >
                        Submit Another Inquiry
                      </Button>,
                    ]}
                  />
                ) : (
                  <Form<InquiryFormValues>
                    form={form}
                    layout="vertical"
                    onFinish={handleFormFinish}
                    initialValues={{
                      society: 'DHA Lahore',
                      plotSize: '5 Marla',
                    }}
                  >
                    <Row gutter={[16, 0]}>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="name"
                          label="Full Name"
                          rules={[
                            { required: true, message: 'Please enter your name' },
                          ]}
                        >
                          <Input placeholder="e.g., Tariq Mahmood" />
                        </Form.Item>
                      </Col>

                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="phone"
                          label="Phone / WhatsApp Number"
                          rules={[
                            {
                              required: true,
                              message: 'Please enter your phone or WhatsApp number',
                            },
                          ]}
                        >
                          <Input placeholder="e.g., 0321-XXXXXXX or +44..." />
                        </Form.Item>
                      </Col>

                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="society"
                          label="Interested Society"
                          rules={[{ required: true }]}
                        >
                          <Select
                            options={[
                              ...societyOptions.map((s) => ({
                                value: s,
                                label: s,
                              })),
                              {
                                value: 'Multiple / Need Advisory',
                                label: 'Multiple / Need Advisory',
                              },
                            ]}
                          />
                        </Form.Item>
                      </Col>

                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="plotSize"
                          label="Preferred Plot / Unit Size"
                          rules={[{ required: true }]}
                        >
                          <Select
                            options={[
                              ...sizeOptions.map((s) => ({ value: s, label: s })),
                              {
                                value: 'Commercial / Designer Villa',
                                label: 'Commercial / Designer Villa',
                              },
                            ]}
                          />
                        </Form.Item>
                      </Col>

                      <Col xs={24}>
                        <Form.Item name="message" label="Message / Budget Notes">
                          <Input.TextArea
                            rows={4}
                            placeholder="Share your preferred phase, installment vs cash preference, or whether you are inquiring from overseas..."
                          />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Space wrap size={12}>
                      <Button
                        type="primary"
                        size="large"
                        icon={<WhatsAppOutlined />}
                        onClick={handleDirectWhatsAppSubmit}
                        style={{
                          backgroundColor: '#1F6E43',
                          borderColor: '#1F6E43',
                        }}
                      >
                        Send via WhatsApp
                      </Button>
                      <Button
                        size="large"
                        htmlType="submit"
                        icon={<SendOutlined />}
                      >
                        Confirm Inquiry Details
                      </Button>
                    </Space>
                  </Form>
                )}
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Embedded Google Map */}
      <section className="zm-section-compact zm-surface-white">
        <div className="zm-container">
          <div style={{ marginBottom: 18 }}>
            <div className="zm-overline" style={{ marginBottom: 8 }}>
              Office Location
            </div>
            <h2
              className="zm-serif"
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: '#1E293B',
                margin: 0,
              }}
            >
              1st Floor, 126-H, Commercial, D.H.A., Lahore, Pakistan
            </h2>
          </div>

          <div
            style={{
              borderRadius: 8,
              overflow: 'hidden',
              border: '1px solid #E2E8F0',
              backgroundColor: '#FAF9F6',
            }}
          >
            <iframe
              title="ZM Associates Office Location — 126-H Commercial, DHA Lahore"
              src={siteConfig.contact.googleMapsEmbedUrl}
              width="100%"
              height="380"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
