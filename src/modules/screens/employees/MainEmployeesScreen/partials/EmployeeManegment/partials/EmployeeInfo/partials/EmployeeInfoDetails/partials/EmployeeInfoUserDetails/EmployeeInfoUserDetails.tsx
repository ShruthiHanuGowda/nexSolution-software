import { FunctionComponent } from 'react';

import { Body1, ButtonBase, ListItem } from '@flyksoft/design/components';

import { EmployeeInfoUserDetailsProps } from './EmployeeInfoUserDetails.type';

export const EmployeeInfoUserDetails: FunctionComponent<
  EmployeeInfoUserDetailsProps
> = (props) => {
  return (
    <ListItem sx={{ pl: 0 }}>
      <ButtonBase
        sx={{
          display: 'felx',
          flexDirection: 'column',
          alignItems: 'start',
          textAlign: 'start',
          gap: 1,
        }}
      >
        <Body1 sx={{ fontWeight: 600, fontSize: { xs: 13 } }}>
          {props.title}
        </Body1>
        <Body1
          sx={{
            fontSize: { lg: 15, xs: 12 },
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
