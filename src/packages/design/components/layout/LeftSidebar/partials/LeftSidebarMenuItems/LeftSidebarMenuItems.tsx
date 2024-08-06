import { Typography } from '@mui/material';
import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Box,
  LeftSidebarMenuItem,
  LeftSidebarMenuItemProps,
} from '@flyksoft/design';
import { TurnOffSvg2 } from '@flyksoft/icons/svg/common/TurnOffSvg2';
import { ROUTES } from '@flyksoft/routes';

import { LeftSidebarMenuItemsProps } from './LeftSidebarMenuItems.types';

const MENU_ITEMS: LeftSidebarMenuItemProps[] = [
  ROUTES.DASHBOARD.main,
  ROUTES.APPOINTMENT.main,
  ROUTES.CUSTOMER.main,
  ROUTES.PRODUCT.main,
  ROUTES.SERVICES.main,
  ROUTES.EMPLOYEES.main,
  ROUTES.REPORTS.main,
  ROUTES.SETTING.main,
];
export const LeftSidebarMenuItems: FunctionComponent<
  LeftSidebarMenuItemsProps
> = (props) => {
  const { t } = useTranslation();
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
      {props.mobileDeign && (
        <Box
          sx={{
            pr: '16px',
            pl: '24px',
            py: '12px',
            fontWeight: '600',
            display: 'flex',
            gap: 3,
            cursor: 'pointer',
            alignItems: 'center',
          }}
          onClick={() => {
            localStorage.removeItem('loginData');
            window.location.href = 'en/auth/login';

          }}
        >
          <TurnOffSvg2 sx={{ height: '16px' }} fontSize='small' />
          <Typography color='#000' variant={'body2'}>
            {t('Log out')}
          </Typography>
        </Box>
      )}
    </Box>
  );
};
