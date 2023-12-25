import { FunctionComponent } from 'react';

import { Box, ButtonBase, Drawer, List, Subtitle2 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';

import { HeaderNotificationDrawerProps } from './HeaderNotificationDrawer.types';
import { HeaderNotificationDrawerList } from './HeaderNotificationDrawerList';

export const HeaderNotificationDrawer: FunctionComponent<
  HeaderNotificationDrawerProps
> = (props) => {
  const list = () => (
    <Box sx={{ width: { lg: '500px', xs: '100%' } }} role='presentation'>
      <Box
        sx={{
          display: 'flex',
          gap: 3,
          p: 4,
          pb: 0,
        }}
      >
        <ButtonBase onClick={props.onClose}>
          <CloseSvg />
        </ButtonBase>
        <Subtitle2>Notification</Subtitle2>
      </Box>
      <List>
        <HeaderNotificationDrawerList
          title='Nastern Dehghan recorded a rate for Guy.'
          code={9871543679}
          time='5 minutes ago'
          src=''
          hideAction
        />
        <HeaderNotificationDrawerList
          title='Nastern Dehghan booked  on November 28.'
          code={9871543679}
          time='5 minutes ago'
          src=''
        />
        <HeaderNotificationDrawerList
          title='Nastern Dehghan recorded a rate for Guy.'
          code={9871543679}
          time='5 minutes ago'
          src=''
        />
      </List>
    </Box>
  );
  return (
    <>
      <div>
        <Drawer anchor='right' open={props.open} onClose={props.onClose}>
          {list()}
        </Drawer>
      </div>
    </>
  );
};
