import { FunctionComponent } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import {
  Box,
  MenuItemProps,
  MenuItemStyles,
  Typography,
} from '@flyksoft/design';

export const SidebarMenuItem: FunctionComponent<MenuItemProps> = (props) => {
  const location = useLocation();
  return (
    <Box
      sx={{
        ...MenuItemStyles(),
      }}
    >
      <NavLink
        className={({ isActive }) =>
          isActive && location.pathname === props.href ? 'active-link' : ''
        }
        to={props.href ?? '#'}
      >
        <Box component='span' zIndex={100}>
          {props.icon}
        </Box>
        <Typography
          sx={{
            zIndex: 100,
          }}
          variant={!props.square ? 'caption' : 'body1'}
        >
          {props.title}
        </Typography>
      </NavLink>
    </Box>
  );
};
