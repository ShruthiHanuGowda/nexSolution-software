'use client';
import type { CSSProperties } from 'react';
import type { TypographyOptions } from '@mui/material/styles/createTypography';

import { rem } from '@flyksoft/helpers';

declare module '@mui/material/styles' {
  export interface TypographyVariants {
    button1: CSSProperties;
    button2: CSSProperties;
    subtitle3: CSSProperties;
  }

  export interface TypographyVariantsOptions {
    button1?: CSSProperties;
    button2?: CSSProperties;
    subtitle3?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  export interface TypographyPropsVariantOverrides {
    button1: true;
    button2: true;
    subtitle3: true;
  }
}

const typographyOption: TypographyOptions = {
  fontFamily: [
    '"Inter"',
    '"Quicksand"',
    'sans-serif',
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
  ].join(','),
  h1: {
    fontSize: rem(48),
    lineHeight: rem(48),
    fontWeight: 600,
    fontVariationSettings: "'dots' 1",
  },
  h2: {
    fontSize: rem(36),
    lineHeight: rem(40),
    fontWeight: 600,
    fontVariationSettings: "'dots' 1",
  },
  h3: {
    fontSize: rem(32),
    lineHeight: rem(56),
    fontWeight: 500,
    fontVariationSettings: "'dots' 1",
  },
  h4: {
    fontSize: rem(24),
    lineHeight: rem(42),
    fontWeight: 500,
    fontVariationSettings: "'dots' 1",
  },
  h5: {
    fontSize: rem(20),
    lineHeight: rem(36),
    fontWeight: 500,
    fontVariationSettings: "'dots' 1",
  },
  h6: {
    fontSize: rem(16),
    lineHeight: rem(28),
    fontWeight: 500,
    fontVariationSettings: "'dots' 1",
  },
  subtitle1: {
    fontSize: rem(24),
    lineHeight: rem(32),
    fontWeight: 600,
  },
  subtitle2: {
    fontSize: rem(20),
    lineHeight: rem(26),
    fontWeight: 600,
  },
  subtitle3: {
    fontSize: rem(12),
    lineHeight: rem(20),
    fontWeight: 400,
    fontFamily: '"Quicksand"',
  },
  body1: {
    fontSize: rem(16),
    lineHeight: rem(24),
    fontWeight: 400,
  },
  body2: {
    fontSize: rem(14),
    lineHeight: rem(20),
    fontWeight: 500,
  },
  button1: {
    fontSize: rem(16),
    lineHeight: rem(28),
    fontWeight: 500,
    fontVariationSettings: "'dots' 1",
  },
  button2: {
    fontSize: rem(14),
    lineHeight: rem(20),
    fontWeight: 500,
    fontVariationSettings: "'dots' 1",
  },
  caption: {
    fontSize: rem(10),
    lineHeight: rem(16),
    fontWeight: 500,
  },
  overline: {
    fontSize: rem(8),
    lineHeight: rem(16),
    fontWeight: 400,
  },
};

export const typography = typographyOption;
