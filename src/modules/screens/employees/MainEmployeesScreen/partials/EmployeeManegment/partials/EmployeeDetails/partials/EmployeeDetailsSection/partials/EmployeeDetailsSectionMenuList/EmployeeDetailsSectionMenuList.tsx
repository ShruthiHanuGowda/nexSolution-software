import { FunctionComponent } from 'react';

import { Body1, ButtonBase, ListItem } from '@flyksoft/design/components';

import { EmployeeDetailsSectionMenuListProps } from './EmployeeDetailsSectionMenuList.type';

export const EmployeeDetailsSectionMenuList: FunctionComponent<
  EmployeeDetailsSectionMenuListProps
> = (props) => {
  return (
    <ListItem>
      <ButtonBase>
        <Body1>{props.title}</Body1>
      </ButtonBase>
    </ListItem>
  );
};
