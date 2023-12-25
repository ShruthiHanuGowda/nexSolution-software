import { useState } from 'react';

import { Badge, IconButton } from '@flyksoft/design';
import { NotificationSvg } from '@flyksoft/icons/svg';

import { HeaderNotificationDrawer } from '../../../TopHeader/partials/HeaderNotification/partials';

export const HeaderNotification = () => {
  const [openHeaderNotificationDrawer, setOpenHeaderNotificationDrawer] =
    useState<boolean>(false);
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
          badgeContent={''}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          color='error'
          sx={{
            '.MuiBadge-badge': {
              transform: 'scale(.55)',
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
