import { FunctionComponent } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import {
  ButtonBase,
  MenuItemProps,
  MenuItemStyles,
  Typography,
} from '@flyksoft/design';

export const SidebarMenuItem: FunctionComponent<MenuItemProps> = (props) => {
  const location = useLocation();
  return (
    <ButtonBase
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
        {props.icon}
        <Typography variant={!props.square ? 'caption' : 'body1'}>
          {props.title}
        </Typography>
      </NavLink>
    </ButtonBase>
  );
};
