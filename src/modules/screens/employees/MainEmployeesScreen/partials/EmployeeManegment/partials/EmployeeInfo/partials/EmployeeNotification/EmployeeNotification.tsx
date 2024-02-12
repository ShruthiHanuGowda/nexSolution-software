import React, { useState } from 'react';
import { Box, FormControlLabel, Subtitle2, Switch } from '@flyksoft/design';
import { useParams } from 'react-router';
import { useGetEmployeenotificationOptionsQuery } from 'apis/Employee/EmployeeApi';
import { useEffect } from 'react';

export const EmployeeNotification = () => {
  const [enableSMSForOnline, setEnableSMSForOnline] = useState(false);
  const [enableSMSForOther, setEnableSMSForOther] = useState(false);
  const [enableEmailForOnline, setEmailForOnline] = useState(false);
  const [enableWhatsappForNewMessages, setEnableWhatsappForNewMessages] =
    useState(false);
  const { id } = useParams();
  const {
    data: employeeNotification,
    error,
    isLoading,
  } = useGetEmployeenotificationOptionsQuery({ id });
  console.log('employeeNotification: ', employeeNotification);
  useEffect(() => {
    console.log('(:', employeeNotification?.enableSMSForOnline);
    setEnableSMSForOnline(employeeNotification?.enableSMSForOnline);
    setEnableSMSForOther(employeeNotification?.enableSMSForOther);
    setEmailForOnline(employeeNotification?.enableEmailForOnline);
    setEnableWhatsappForNewMessages(
      employeeNotification?.enableWhatsappForNewMessages
    );
  }, []);
  return (
    <>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          my: 2,
          p: 4,
        }}
      >
        <Subtitle2 fontSize={20}>Send SMS when:</Subtitle2>
        <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: 5 }}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                checked={enableSMSForOnline}
                sx={{ mr: 3 }}
                size='medium'
              />
            }
            label='Online booking are created, changed, or removed'
          />
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                checked={enableSMSForOther}
                sx={{ mr: 3 }}
                size='medium'
              />
            }
            label='Other booking are created, changed, or removed'
          />
        </Box>

        <Subtitle2 fontSize={20}>Send Email when:</Subtitle2>
        <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: 5 }}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                checked={enableEmailForOnline}
                sx={{ mr: 3 }}
                size='medium'
              />
            }
            label='Online booking are created'
          />
        </Box>

        <Subtitle2 fontSize={20}>Send mobile app notification when:</Subtitle2>
        <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: 5 }}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                checked={enableWhatsappForNewMessages}
                sx={{ mr: 3 }}
                size='medium'
              />
            }
            label='New message is received'
          />
        </Box>
      </Box>
    </>
  );
};
