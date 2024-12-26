import { useAtom, useSetAtom } from 'jotai';
import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';

import {
  Box,
  ButtonBase,
  MenuItemProps,
  MenuItemStyles,
  openLeftSidebarAtom,
  Typography,
} from '@flyksoft/design';
import { finalCheckoutAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/FinalCheckoutDrawer';
import { singleCheckoutDrawerAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/SingleCheckoutDrawer';
import { Tooltip } from '@mui/material';
// export const openLeftSidebarAtom = atom(false);
export const SidebarMenuItem: FunctionComponent<MenuItemProps> = (props) => {
  const location = useLocation();
  const Tag = props.href ? NavLink : ButtonBase;
  const setFinalCheckout = useSetAtom(finalCheckoutAtom);
  const setSingleCheckoutDrawer = useSetAtom(singleCheckoutDrawerAtom);
  const { t } = useTranslation();
  const [openLeftSidebar] = useAtom(openLeftSidebarAtom);
  console.log("tool tip", openLeftSidebar)

  const renderToolTip = openLeftSidebar ? (<Box component='span' zIndex={100}>
    {props.icon}
  </Box>) : (
    <Tooltip title={props.title} arrow>
      <Box component='span' zIndex={100}>
        {props.icon}
      </Box>
    </Tooltip>
  )

  return (
    <Box
      sx={{
        ...MenuItemStyles(props.mobileDeign),
      }}
    >
      <Tag
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        className={
          props.href
            ? ({ isActive }) => {
              if (
                props.title === t('Dashboard') &&
                location.pathname === '/en/'
              )
                return 'active-link';
              return isActive && props.title !== t('Dashboard')
                ? 'active-link'
                : '';
            }
            : ''
        }
        to={props.href ?? '#'}
        onClick={() => {
          if (props.title === t('Log out')) {
            localStorage.removeItem('loginData');
            window.location.href = 'en/auth/login';
          }
          if (
            props.title === t('Appointment') ||
            props.title === t('Settings')
          ) {
            setFinalCheckout('');
            setSingleCheckoutDrawer('');
          }
        }}
      >
        {renderToolTip}
        {props.hideTitle && (
          <Typography
            sx={{
              zIndex: 100,
            }}
            variant={'body2'}
          >
            {props.title}
          </Typography>
        )}
      </Tag>
    </Box>
  );
};
