import { useEffect, useState } from 'react';

import { Badge, IconButton } from '@flyksoft/design';
import { NotificationSvg } from '@flyksoft/icons/svg';

import { keyframes } from '@emotion/react';
import { useGetNotifications } from 'apis/Appointment/AppointmentApi';
import { HeaderNotificationDrawer } from './partials';

export const HeaderNotification = () => {
  const { data: notifications } = useGetNotifications();

  const [openHeaderNotificationDrawer, setOpenHeaderNotificationDrawer] =
    useState<boolean>(false);
  const [hasNotifications, setHasNotifications] = useState<boolean>(false);

  useEffect(() => {
    setHasNotifications(notifications && notifications?.appointments?.length > 0);
  }, [notifications]);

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
