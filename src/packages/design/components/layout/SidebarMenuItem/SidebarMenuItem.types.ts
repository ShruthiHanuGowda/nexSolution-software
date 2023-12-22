import { ReactNode } from 'react';

export type MenuItemProps = {
  square?: boolean;
  icon: ReactNode;
  title: ReactNode;
  href?: string;
};
