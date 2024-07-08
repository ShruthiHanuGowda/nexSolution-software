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

export const EmployeeNotification = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const {
    data: notifications,
    isError,
    isLoading,
  } = useGetEmployeeNotification(id) as {
    data: INotificationOptions;
    isError: boolean;
    isLoading: boolean;
  };

  const changeEmployeeNotificationOptions = useEmployeeNotificationOptions(id);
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
        <div>{t('loading')}</div>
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
              checked={notif.enableSMSForOnline}
              onChange={() => {
                setNotif({
                  ...notif,
                  enableSMSForOnline: !notif.enableSMSForOnline,
                });
                changeEmployeeNotificationOptions.mutate({
                  notification: {
                    ...notifications,
                    enableSMSForOnline: !notifications.enableSMSForOnline,
                  },
                });
              }}
              label={t('Online booking are created, changed, or removed')}
            />
            <SwitchChanger
              checked={notif.enableSMSForOther}
              onChange={() => {
                setNotif({
                  ...notif,
                  enableSMSForOther: !notif.enableSMSForOther,
                });
                changeEmployeeNotificationOptions.mutate({
                  notification: {
                    ...notifications,
                    enableSMSForOther: !notifications.enableSMSForOther,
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
              checked={notif.enableEmailForOnline}
              onChange={() => {
                setNotif({
                  ...notif,
                  enableEmailForOnline: !notif.enableEmailForOnline,
                });
                changeEmployeeNotificationOptions.mutate({
                  notification: {
                    ...notifications,
                    enableEmailForOnline: !notifications.enableEmailForOnline,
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
              checked={notif.enableWhatsappForNewMessages}
              onChange={() => {
                setNotif({
                  ...notif,
                  enableWhatsappForNewMessages:
                    !notif.enableWhatsappForNewMessages,
                });
                changeEmployeeNotificationOptions.mutate({
                  notification: {
                    ...notifications,
                    enableWhatsappForNewMessages:
                      !notifications.enableWhatsappForNewMessages,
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
