import { FunctionComponent } from 'react';

import { ListItem, ListItemText } from '@flyksoft/design';

import { BestEmployeesTabelListItemProps } from './BestEmployeesTabelListItem.types';

export const BestEmployeesTabelListItem: FunctionComponent<
  BestEmployeesTabelListItemProps
> = (props) => {
  return (
    <ListItem
      divider
      sx={{
        py: 1,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
      }}
      disablePadding
    >
      <ListItemText
        sx={{
          '& span': {
            fontSize: '12px ',
          },
        }}
        primary={props.title}
      />
      <ListItemText
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          '& span': {
            fontSize: '14px ',
            fontWeight: '500',
          },
        }}
        primary={props.value}
      />
    </ListItem>
  );
};
