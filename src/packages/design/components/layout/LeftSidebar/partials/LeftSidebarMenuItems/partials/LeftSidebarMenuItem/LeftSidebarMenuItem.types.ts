import { ReactNode } from 'react';

export type LeftSidebarMenuItemProps = {
  icon: ReactNode;
  title: string;
  href?: string;
  openLeftSidebar?: boolean;
  mobileDeign?: boolean;
};
