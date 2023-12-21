import { FunctionComponent } from 'react';

import {
  Box,
  LeftSidebarMenuItem,
  LeftSidebarMenuItemProps,
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes';

import { LeftSidebarMenuItemsProps } from './LeftSidebarMenuItems.types';

const MENU_ITEMS: LeftSidebarMenuItemProps[] = [ROUTES.DASHBOARD.main];
export const LeftSidebarMenuItems: FunctionComponent<
  LeftSidebarMenuItemsProps
> = (props) => {
  return (
    <Box px={1} flexGrow={1}>
      {MENU_ITEMS.map((route) => (
        <LeftSidebarMenuItem
          key={route.href}
          openLeftSidebar={props.openLeftSidebar}
          {...route}
        />
      ))}
    </Box>
  );
};
