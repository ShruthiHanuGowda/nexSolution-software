import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import {
  useEmployeeNotificationOptions,
  useGetEmployeeNotification,
} from 'apis/Employee/EmployeeApis';
import { INotificationOptions } from 'types';

import { Box, Subtitle2 } from '@flyksoft/design';

import { SwitchChanger } from '../SwitchChanger/SwitchChanger';
import { Skeleton } from '@mui/material';

export const EmployeeNotification = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const {
    data: notifications,
    isLoading,
  } = useGetEmployeeNotification(id) as {
    data: INotificationOptions;
    isError: boolean;
    isLoading: boolean;
  };

  const changeEmployeeNotificationOptions = useEmployeeNotificationOptions(id!);
  const [notif, setNotif] = useState<INotificationOptions>({
    enableSMSForOnline: false,
    enableSMSForOther: false,
    enableEmailForOnline: false,
    enableWhatsappForNewMessages: false,
  });

  useEffect(() => {
    setNotif({ ...notifications });
  }, [notifications]);

  return (
    <>
      {isLoading ? (
        <Box>
        <Skeleton variant="rounded" sx={{mt:2}} width={'95%'} height={500} />
      </Box>
      ) : (
        <Box
          sx={{
            backgroundColor: (theme) => theme.palette.background.paper,
            borderRadius: (theme) => theme.spacing(3),
            border: (theme) => `1px solid ${theme.palette.grey[300]}`,
            boxShadow: (theme) => theme.shadows[17],
            my: 2,
            m: { lg: 0, xs: 2 },
            p: { lg: 4, xs: 2 },
          }}
        >
          <Subtitle2 fontSize={{ lg: 20, xs: 14 }}>
            {t('Send SMS when')}:
          </Subtitle2>
          <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: { lg: 5, xs: 2 } }}>
            <SwitchChanger
              checked={notif.enableSMSForOnline ?? false}
              onChange={(e) => {
                setNotif({
                  ...notif,
                  enableSMSForOnline: e.target.checked?? false,
                });
                changeEmployeeNotificationOptions.mutate({
                  notification: {
                    ...notifications,
                    enableSMSForOnline: e.target.checked?? false,
                  },
                });
              }}
              label={t('Online booking are created, changed, or removed')}
            />
            <SwitchChanger
              checked={notif.enableSMSForOther ?? false}
              onChange={(e) => {
                setNotif({
                  ...notif,
                  enableSMSForOther: e.target.checked?? false,
                });
                changeEmployeeNotificationOptions.mutate({
                  notification: {
                    ...notifications,
                    enableSMSForOther: e.target.checked?? false,
                  },
                });
              }}
              label={t('Other booking are created, changed, or removed')}
            />
          </Box>

          <Subtitle2 fontSize={{ lg: 20, xs: 14 }}>
            {t('Send Email when')}:
          </Subtitle2>
          <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: { lg: 5, xs: 2 } }}>
            <SwitchChanger
              checked={notif.enableEmailForOnline ?? false}
              onChange={(e) => {
                setNotif({
                  ...notif,
                  enableEmailForOnline: e.target.checked?? false,
                });
                changeEmployeeNotificationOptions.mutate({
                  notification: {
                    ...notifications,
                    enableEmailForOnline: e.target.checked?? false,
                  },
                });
              }}
              label='Online booking are created'
            />
          </Box>

          <Subtitle2 fontSize={{ lg: 20, xs: 14 }}>
            {t('Send mobile app notification when')}:
          </Subtitle2>
          <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: { lg: 5, xs: 2 } }}>
            <SwitchChanger
              checked={notif.enableWhatsappForNewMessages ?? false}
              onChange={(e) => {
                setNotif({
                  ...notif,
                  enableWhatsappForNewMessages:
                    e.target.checked?? false
                });
                changeEmployeeNotificationOptions.mutate({
                  notification: {
                    ...notifications,
                    enableWhatsappForNewMessages:
                     e.target.checked?? false
                  },
                });
              }}
              label={t('New message is received')}
            />
          </Box>
        </Box>
      )}
    </>
  );
};
