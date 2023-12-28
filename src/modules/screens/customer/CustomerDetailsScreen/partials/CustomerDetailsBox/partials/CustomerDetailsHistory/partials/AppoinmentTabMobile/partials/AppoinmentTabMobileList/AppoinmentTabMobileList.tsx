import { FunctionComponent } from 'react';

import { Box, Caption, ListItem, Subtitle3 } from '@flyksoft/design';

import { AppoinmentTabMobileListProps } from './AppoinmentTabMobileList.type';

export const AppoinmentTabMobileList: FunctionComponent<
  AppoinmentTabMobileListProps
> = (props) => {
  return (
    <>
      <ListItem sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <Subtitle3>{props?.number}</Subtitle3>
        <Box sx={{ display: 'flex', flex: 1, justifyContent: 'space-between' }}>
          <Caption sx={{ fontWeight: 600 }}>{props.title}</Caption>
          <Subtitle3 sx={{ fontWeight: 500 }}>{props.desc}</Subtitle3>
        </Box>
      </ListItem>
    </>
  );
};
