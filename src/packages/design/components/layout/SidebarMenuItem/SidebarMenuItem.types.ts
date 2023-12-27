import { ReactNode } from 'react';
import { SxProps } from '@mui/material';

export type MenuItemProps = {
  square?: boolean;
  icon: ReactNode;
  title: ReactNode;
  href?: string;
  sx?: SxProps;
  hideTitle?: boolean;
  mobileDeign?: boolean;
};
