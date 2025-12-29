import React from 'react';

export type Theme = 'light' | 'dark';
export type Language = 'zh' | 'en';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
}