import type { ThemeConfig } from 'antd';

export const zmTheme: ThemeConfig = {
  token: {
    colorPrimary: '#5C768D',
    colorInfo: '#5C768D',
    colorSuccess: '#1F6E43',
    colorWarning: '#B8934A',
    colorTextBase: '#1E293B',
    colorText: '#1E293B',
    colorTextSecondary: '#475569',
    colorTextTertiary: '#64748B',
    colorBgBase: '#FFFFFF',
    colorBgLayout: '#FAF9F6',
    colorBgContainer: '#FFFFFF',
    colorBorder: '#E2E8F0',
    colorBorderSecondary: '#EDF2F7',
    borderRadius: 6,
    borderRadiusLG: 8,
    borderRadiusSM: 4,
    fontFamily:
      '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 15,
    lineHeight: 1.65,
    boxShadow: '0 1px 2px rgba(30, 41, 59, 0.04)',
    boxShadowSecondary: '0 6px 20px rgba(30, 41, 59, 0.06)',
  },
  components: {
    Layout: {
      bodyBg: '#FAF9F6',
      headerBg: '#FFFFFF',
      footerBg: '#FFFFFF',
    },
    Button: {
      controlHeight: 42,
      controlHeightLG: 46,
      paddingInline: 20,
      fontWeight: 500,
      primaryShadow: 'none',
      defaultShadow: 'none',
    },
    Card: {
      colorBgContainer: '#FFFFFF',
      colorBorderSecondary: '#E2E8F0',
      paddingLG: 24,
    },
    Table: {
      headerBg: '#FAF9F6',
      headerColor: '#1E293B',
      borderColor: '#E2E8F0',
      rowHoverBg: '#FAF9F6',
    },
    Tag: {
      defaultBg: '#FAF9F6',
      defaultColor: '#475569',
    },
    Segmented: {
      trackBg: '#F4F2EC',
      itemSelectedBg: '#FFFFFF',
      itemSelectedColor: '#1E293B',
    },
    Tabs: {
      inkBarColor: '#B8934A',
      itemSelectedColor: '#1E293B',
      itemHoverColor: '#5C768D',
    },
    Input: {
      controlHeight: 42,
    },
    Select: {
      controlHeight: 42,
    },
  },
};
