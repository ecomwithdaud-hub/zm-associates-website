'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button, Space } from 'antd';
import {
  ArrowRightOutlined,
  LeftOutlined,
  PhoneOutlined,
  RightOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import type { HeroSlide } from '@/lib/projectAssets';
import { buildWhatsAppLink, siteConfig } from '@/data/siteConfig';

interface HeroSlideshowProps {
  slides: HeroSlide[];
}

export default function HeroSlideshow({ slides }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const whatsappHref = buildWhatsAppLink(
    'Assalam-o-Alaikum ZM Associates, I would like current rates and investment details.',
  );

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 'clamp(460px, 68vh, 640px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: '#1E293B',
      }}
    >
      {/* Auto-Moving Crossfade Slides */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: isActive ? 1 : 0,
              transition: 'opacity 0.9s ease-in-out',
              zIndex: 1,
            }}
          >
            <picture>
              <source media="(max-width: 640px)" srcSet={slide.mobile} />
              <source media="(max-width: 1024px)" srcSet={slide.tablet} />
              <img
                src={slide.desktop}
                alt={slide.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </picture>
          </div>
        );
      })}

      {/* Very Light Slight Black Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.30) 0%, rgba(15, 23, 42, 0.46) 100%)',
          zIndex: 2,
        }}
      />

      {/* Hero Foreground Content */}
      <div
        className="zm-container"
        style={{
          position: 'relative',
          zIndex: 3,
          paddingTop: 56,
          paddingBottom: 68,
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <div
            style={{
              display: 'inline-block',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#F3D999',
              marginBottom: 14,
            }}
          >
            DHA Lahore • MGH Pakistan • Nova Homes • Inmol Housing
          </div>

          <h1
            className="zm-serif"
            style={{
              fontSize: 'clamp(2rem, 4.4vw, 3.35rem)',
              fontWeight: 600,
              color: '#FFFFFF',
              lineHeight: 1.14,
              margin: '0 0 14px',
              textShadow: '0 2px 12px rgba(15, 23, 42, 0.35)',
            }}
          >
            {siteConfig.brandName}
          </h1>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
              color: 'rgba(255, 255, 255, 0.92)',
              margin: '0 0 26px',
              fontWeight: 400,
              textShadow: '0 1px 8px rgba(15, 23, 42, 0.35)',
            }}
          >
            Verified Residential Plots, Commercial Spaces, Files &amp; Designer
            Villas — Led by {siteConfig.chiefExecutive.name}
          </p>

          <Space wrap size={12}>
            <Button
              type="primary"
              size="large"
              icon={<WhatsAppOutlined />}
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: '#1F6E43',
                borderColor: '#1F6E43',
                height: 46,
                paddingInline: 22,
              }}
            >
              WhatsApp Now
            </Button>
            <Button
              size="large"
              icon={<PhoneOutlined />}
              href={siteConfig.contact.primaryMobileTel}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderColor: 'rgba(255, 255, 255, 0.95)',
                color: '#1E293B',
                height: 46,
                paddingInline: 20,
              }}
            >
              {siteConfig.contact.primaryMobileDisplay}
            </Button>
            <Link href="/projects">
              <Button
                size="large"
                icon={<ArrowRightOutlined />}
                iconPosition="end"
                style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.38)',
                  borderColor: 'rgba(255, 255, 255, 0.65)',
                  color: '#FFFFFF',
                  height: 46,
                  paddingInline: 20,
                }}
              >
                Explore Projects
              </Button>
            </Link>
          </Space>
        </div>
      </div>

      {/* Subtle Prev / Next Controls (Desktop) */}
      {slides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="zm-desktop-only"
            style={{
              position: 'absolute',
              left: 18,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 4,
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.45)',
              backgroundColor: 'rgba(15, 23, 42, 0.28)',
              color: '#FFFFFF',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <LeftOutlined style={{ fontSize: 13 }} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="zm-desktop-only"
            style={{
              position: 'absolute',
              right: 18,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 4,
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.45)',
              backgroundColor: 'rgba(15, 23, 42, 0.28)',
              color: '#FFFFFF',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <RightOutlined style={{ fontSize: 13 }} />
          </button>

          {/* Slide Dots */}
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 4,
              display: 'flex',
              gap: 7,
            }}
          >
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                style={{
                  width: idx === activeIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 99,
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  transition: 'width 0.25s ease, background-color 0.25s ease',
                  backgroundColor:
                    idx === activeIndex
                      ? '#E6C67A'
                      : 'rgba(255, 255, 255, 0.55)',
                }}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
