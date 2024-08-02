import { useGetNotifications } from 'apis/Appointment/AppointmentApi';
import { FunctionComponent } from 'react';

import { Box, ButtonBase, Drawer, List, Subtitle2 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';

import { HeaderNotificationDrawerProps } from './HeaderNotificationDrawer.types';
import { HeaderNotificationDrawerList } from './HeaderNotificationDrawerList';

export const HeaderNotificationDrawer: FunctionComponent<
  HeaderNotificationDrawerProps
> = (props) => {
  const { data: notifications } = useGetNotifications();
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
        {notifications?.appointments?.map((item) => (
          <HeaderNotificationDrawerList
            title={`${item?.customer?.name} booked ${item?.services[0]?.service}`}
            code={item?.customer?.phone}
            time={item?.createdAt}
            id={item?.id}
            key={item?.id}
            src=''
          />
        ))}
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
