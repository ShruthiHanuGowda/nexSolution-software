import {
  Box,
  LeftSidebarMenuItem,
  LeftSidebarMenuItemProps,
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes';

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
export const LeftSidebarMenuItems = () => {
  return (
    <Box flexGrow={1}>
      {MENU_ITEMS.map((route) => (
        <LeftSidebarMenuItem key={route.href} {...route} />
      ))}
    </Box>
  );
};
