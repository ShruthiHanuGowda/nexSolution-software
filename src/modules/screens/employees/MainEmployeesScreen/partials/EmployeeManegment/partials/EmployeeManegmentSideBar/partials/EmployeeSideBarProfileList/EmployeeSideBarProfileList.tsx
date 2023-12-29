import { FunctionComponent } from 'react';

import { Avatar, Body1, ButtonBase } from '@flyksoft/design';

import { EmployeeSideBarListProps } from './EmployeeSideBarList.type';

export const EmployeeSideBarProfileList: FunctionComponent<
  EmployeeSideBarListProps
> = (props) => {
  return (
    <ButtonBase
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'center',
        justifyContent: 'start',
      }}
    >
      <Avatar sx={{ width: 50, height: 50 }} src={props?.src} />
      <Body1 sx={{ fontWeight: '600', fontSize: { lg: 16, xs: 14 } }}>
        {props.name}
      </Body1>
    </ButtonBase>
  );
};
