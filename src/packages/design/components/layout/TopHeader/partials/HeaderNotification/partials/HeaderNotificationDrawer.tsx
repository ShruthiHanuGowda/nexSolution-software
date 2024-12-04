import { useGetNotifications } from 'apis/Appointment/AppointmentApi';
import { FunctionComponent, useEffect, useState } from 'react';

import { Box, ButtonBase, Drawer, List, Subtitle2 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { HeaderNotificationDrawerProps } from './HeaderNotificationDrawer.types';
import { HeaderNotificationDrawerList } from './HeaderNotificationDrawerList';

export const HeaderNotificationDrawer: FunctionComponent<
  HeaderNotificationDrawerProps
> = (props) => {
  const { data: notificationsData } = useGetNotifications();
  const [notifications, setNotifications] = useState<any>([]);
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  useEffect(() => {
    setNotifications(notificationsData?.appointments);
  }, [notificationsData?.appointments]);

  useEffect(() => {
    // opening a connection to the server to begin receiving events from it
    const eventSource = new EventSource(`${BASE_URL}/notificationEvents?token=${loginResponse?.accessToken}&location=${branchId}`);

    // attaching a handler to receive message events
    eventSource.onmessage = (event) => {
      const data: any = JSON.parse(event.data);
      setNotifications(data?.appointments);
    };

    // terminating the connection on component unmount
    return () => eventSource.close();
  }, []);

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
        {notifications?.map((item) => (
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
