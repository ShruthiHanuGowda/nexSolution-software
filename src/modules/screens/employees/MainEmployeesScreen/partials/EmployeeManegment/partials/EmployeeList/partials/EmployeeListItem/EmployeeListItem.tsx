import { FunctionComponent } from 'react';
import { useNavigate } from 'react-router-dom';

import { Avatar, Body1, ButtonBase } from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes/router';

import { EmployeeListItemProps } from './EmployeeListItem.type';

export const EmployeeListItem: FunctionComponent<EmployeeListItemProps> = (
  props
) => {
  const navigate = useNavigate();

  return (
    <ButtonBase
      onClick={() =>
        navigate(ROUTES.EMPLOYEES_INFO.main.href + '/' + props.employeeId)
      }
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'center',
        justifyContent: 'start',
      }}
    >
      <Avatar sx={{ width: 50, height: 50 }} src={props?.image} />
      <Body1 sx={{ fontWeight: '600', fontSize: { lg: 16, xs: 14 } }}>
        {props.name}
      </Body1>
    </ButtonBase>
  );
};
