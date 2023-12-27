import { FunctionComponent } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import {
  Box,
  ButtonBase,
  MenuItemProps,
  MenuItemStyles,
  Typography,
} from '@flyksoft/design';

export const SidebarMenuItem: FunctionComponent<MenuItemProps> = (props) => {
  const location = useLocation();
  const Tag = props.href ? NavLink : ButtonBase;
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
                if (props.title === 'Dashboard' && location.pathname === '/en/')
                  return 'active-link';
                return isActive && props.title !== 'Dashboard'
                  ? 'active-link'
                  : '';
              }
            : ''
        }
        to={props.href ?? '#'}
      >
        <Box component='span' zIndex={100}>
          {props.icon}
        </Box>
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
