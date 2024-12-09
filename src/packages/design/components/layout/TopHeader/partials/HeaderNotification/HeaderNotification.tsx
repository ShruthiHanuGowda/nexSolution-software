import { keyframes } from '@emotion/react';
import { useEffect, useState } from 'react';

import { Badge, IconButton } from '@flyksoft/design';
import { NotificationSvg } from '@flyksoft/icons/svg';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { NewNotificationModal } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/NewNotificationModal';
import { fetchNotifications, useGetNotifications } from 'apis/Appointment/AppointmentApi';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { HeaderNotificationDrawer } from './partials';

export const HeaderNotification = () => {
  const { data: notificationsData } = useGetNotifications();
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const [notifyModal, setNotifyModal] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');

  const [openHeaderNotificationDrawer, setOpenHeaderNotificationDrawer] =
    useState<boolean>(false);
  const [hasNotifications, setHasNotifications] = useState<boolean>(false);

  useEffect(() => {
    if (notificationsData && notificationsData?.appointments?.length > 0) {
      setHasNotifications(true);
    }
    else {
      setHasNotifications(false);
    }
  }, [notificationsData]);

  useEffect(() => {
    if (loginResponse?.accessToken && branchId) {
      getNotifications(branchId, loginResponse?.accessToken)
    }
  }, [loginResponse?.accessToken, branchId]);

  const getNotifications = async (id: string, token: string) => {
    const res = await fetchNotifications(id!, token);
    if ((res && res?.appointments?.length > 0)) {
      setHasNotifications(true);
      setNotifyModal(true)
      setMessage(`You have ${res?.appointments?.length} online booking`)
    } else {
      setHasNotifications(false);
      setNotifyModal(false)
    }
  };

  useEffect(() => {
    // opening a connection to the server to begin receiving events from it
    const eventSource = new EventSource(`${BASE_URL}/notificationEvents?token=${loginResponse?.accessToken}&location=${branchId}`);

    // attaching a handler to receive message events
    eventSource.onmessage = (event) => {
      const data: any = JSON.parse(event.data);
      if (data && data?.appointments?.length > 0) {
        setHasNotifications(true);
        setNotifyModal(true);
        setMessage(`You have ${data?.appointments?.length} online booking`)
      }
    };

    // terminating the connection on component unmount
    return () => eventSource.close();
  }, []);

  const handleConfirmNotifyModal = () => {
    setOpenHeaderNotificationDrawer(true)
    setNotifyModal(false)
  }

  const pulseAnimation = keyframes`
    0% {
      transform: scale(0.95);
      box-shadow: 0 0 0 0 rgba(255, 82, 82, 0.7);
    }
    70% {
      transform: scale(1);
      box-shadow: 0 0 0 10px rgba(255, 82, 82, 0);
    }
    100% {
      transform: scale(0.95);
      box-shadow: 0 0 0 0 rgba(255, 82, 82, 0);
    }
  `;

  return (
    <>
      <NewNotificationModal
        open={notifyModal}
        onClose={() => setNotifyModal(false)}
        onConfirm={handleConfirmNotifyModal}
        message={message}
      />
      <IconButton
        onClick={() => setOpenHeaderNotificationDrawer(true)}
        sx={{
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          borderRadius: '50%',
          width: '45px',
          height: '45px',
          boxShadow: (theme) => theme.shadows[10],
          backgroundColor: (theme) => theme.palette.grey[100],
        }}
      >
        <Badge
          variant="dot"
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          color='error'
          invisible={!hasNotifications}
          sx={{
            '.MuiBadge-dot': {
              width: 8,
              height: 8,
              minWidth: 8,
              borderRadius: '50%',
              top: 1,
              right: 1,
              animation: hasNotifications ? `${pulseAnimation} 2s infinite` : 'none',
            },
          }}
        >
          <NotificationSvg />
        </Badge>
      </IconButton>
      <HeaderNotificationDrawer
        open={openHeaderNotificationDrawer}
        onClose={() => setOpenHeaderNotificationDrawer(false)}
      />
    </>
  );
};
