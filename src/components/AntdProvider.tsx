'use client';

import '@ant-design/v5-patch-for-react-19';
import React from 'react';
import { App, ConfigProvider } from 'antd';
import { zmTheme } from '@/theme/antdTheme';

export default function AntdProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConfigProvider theme={zmTheme}>
      <App>{children}</App>
    </ConfigProvider>
  );
}
