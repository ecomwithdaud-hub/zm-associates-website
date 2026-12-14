'use client';

import React from 'react';
import { PictureOutlined, UserOutlined } from '@ant-design/icons';

interface ArchitecturalPlaceholderProps {
  title: string;
  subtitle?: string;
  folderHint?: string;
  height?: number | string;
  variant?: 'project' | 'portrait';
}

export default function ArchitecturalPlaceholder({
  title,
  subtitle,
  folderHint,
  height = 220,
  variant = 'project',
}: ArchitecturalPlaceholderProps) {
  return (
    <div
      style={{
        height,
        width: '100%',
        backgroundColor: '#F4F2EC',
        backgroundImage:
          'linear-gradient(to right, rgba(226, 232, 240, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.55) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        border: '1px solid #E2E8F0',
        borderRadius: 6,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#5C768D',
          fontSize: 18,
          marginBottom: 12,
        }}
      >
        {variant === 'portrait' ? <UserOutlined /> : <PictureOutlined />}
      </div>

      <div
        className="zm-serif"
        style={{
          fontSize: 16,
          fontWeight: 600,
          color: '#1E293B',
          lineHeight: 1.3,
        }}
      >
        {title}
      </div>

      {subtitle ? (
        <div
          style={{
            fontSize: 13,
            color: '#475569',
            marginTop: 4,
            maxWidth: 280,
          }}
        >
          {subtitle}
        </div>
      ) : null}

      {folderHint ? (
        <div
          style={{
            marginTop: 10,
            fontSize: 11,
            color: '#64748B',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: 4,
            padding: '3px 8px',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          }}
        >
          {folderHint}
        </div>
      ) : null}
    </div>
  );
}
