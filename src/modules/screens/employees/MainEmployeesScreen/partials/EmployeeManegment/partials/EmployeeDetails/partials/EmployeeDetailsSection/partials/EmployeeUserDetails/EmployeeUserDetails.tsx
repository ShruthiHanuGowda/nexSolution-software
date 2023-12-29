import { FunctionComponent } from 'react';

import { Body1, ButtonBase, ListItem } from '@flyksoft/design/components';

import { EmployeeUserDetailsProps } from './EmployeeUserDetails.type';

export const EmployeeUserDetails: FunctionComponent<
  EmployeeUserDetailsProps
> = (props) => {
  return (
    <ListItem sx={{ pl: 0 }}>
      <ButtonBase
        sx={{
          display: 'felx',
          flexDirection: 'column',
          alignItems: 'start',
          gap: 1,
        }}
      >
        <Body1 sx={{ fontWeight: 600 }}>{props.title}</Body1>
        <Body1
          sx={{
            fontSize: 15,
            color: (theme) => theme.palette.text.primary + '!important',
            fontWeight: 500,
          }}
        >
          {props.desc}
        </Body1>
      </ButtonBase>
    </ListItem>
  );
};
