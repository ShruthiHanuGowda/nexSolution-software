import { ReactNode } from 'react';

export type LeftSidebarMenuItemProps = {
  icon: ReactNode;
  title: ReactNode;
  href?: string;
  openLeftSidebar?: boolean;
  mobileDeign?: boolean;
};
