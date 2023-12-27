import { FunctionComponent } from 'react';

import { ListItem, ListItemIcon, ListItemText } from '@flyksoft/design';

import { BestEmployeMoreDetailsDraweListProps } from './BestEmployeMoreDetailsDraweList.type';
export const BestEmployeMoreDetailsDraweList: FunctionComponent<
  BestEmployeMoreDetailsDraweListProps
> = (props) => {
  return (
    <>
      <ListItem
        sx={{
          display: 'flex',
          width: '100%',
          gap: { lg: 4, xs: 3.2 },
          px: { lg: 5.5, xs: 3 },
          pb: { lg: 5, xs: 3.3 },
        }}
        key='test'
        disablePadding
      >
        <ListItemIcon
          sx={{
            minWidth: { lg: '32px', xs: '24px' },
          }}
        >
          {props?.icon}
        </ListItemIcon>
        <ListItemText
          primary={props?.title}
          sx={{
            '.MuiTypography-root': {
              fontSize: '14px !important',
              fontWeight: '500',
            },
          }}
        />
      </ListItem>
    </>
  );
};
