import React from 'react';
import type { Metadata } from 'next';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import AntdProvider from '@/components/AntdProvider';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MobileQuickBar from '@/components/MobileQuickBar';
import { getBrandAssetStatus } from '@/lib/projectAssets';
import { siteConfig } from '@/data/siteConfig';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brandName} | Estate Consultants — DHA Lahore`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    'ZM Associates — Established DHA Lahore real estate consultants led by Chief Executive Muhammad Younas Shahzad. Dealing in DHA Lahore, Mangla Greens Housing (MGH Pakistan), Nova Homes, and Inmol Housing Society.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { hasLogo } = getBrandAssetStatus();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AntdRegistry>
          <AntdProvider>
            <div
              style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#FAF9F6',
              }}
            >
              <SiteHeader hasLogo={hasLogo} />
              <main style={{ flex: 1 }}>{children}</main>
              <SiteFooter hasLogo={hasLogo} />
              <MobileQuickBar />
            </div>
          </AntdProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
