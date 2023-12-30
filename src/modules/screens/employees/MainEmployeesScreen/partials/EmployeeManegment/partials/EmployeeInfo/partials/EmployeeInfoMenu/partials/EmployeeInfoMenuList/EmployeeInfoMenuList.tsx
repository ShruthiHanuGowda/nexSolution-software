import { FunctionComponent } from 'react';

import { Body1, ButtonBase, ListItem } from '@flyksoft/design/components';

import { EmployeeInfoMenuListProps } from './EmployeeInfoMenuList.type';

export const EmployeeInfoMenuList: FunctionComponent<
  EmployeeInfoMenuListProps
> = (props) => {
  return (
    <ListItem onClick={props.onClick}>
      <ButtonBase>
        <Body1>{props.title}</Body1>
      </ButtonBase>
    </ListItem>
  );
};
