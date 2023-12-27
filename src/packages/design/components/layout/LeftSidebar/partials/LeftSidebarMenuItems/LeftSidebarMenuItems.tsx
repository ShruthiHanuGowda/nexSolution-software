import { FunctionComponent } from 'react';

import {
  Box,
  LeftSidebarMenuItem,
  LeftSidebarMenuItemProps,
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes';

import { LeftSidebarMenuItemsProps } from './LeftSidebarMenuItems.types';

const MENU_ITEMS: LeftSidebarMenuItemProps[] = [
  ROUTES.DASHBOARD.main,
  ROUTES.APPOINTMENT.main,
  ROUTES.CUSTOMER.main,
  ROUTES.MARKETING.main,
  ROUTES.SERVICES.main,
  ROUTES.EMPLOYEES.main,
  ROUTES.REPORTS.main,
  ROUTES.SETTING.main,
];
export const LeftSidebarMenuItems: FunctionComponent<
  LeftSidebarMenuItemsProps
> = (props) => {
  return (
    <Box flexGrow={1}>
      {MENU_ITEMS.map((route) => {
        return (
          <LeftSidebarMenuItem
            key={route.href}
            mobileDeign={props.mobileDeign}
            openLeftSidebar={props.openLeftSidebar}
            {...route}
          />
        );
      })}
    </Box>
  );
};
