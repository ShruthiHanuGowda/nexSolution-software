import { useState, useReducer } from 'react';
import { Box, FormControlLabel, Subtitle2, Switch } from '@flyksoft/design';
import { useParams } from 'react-router';
import { useGetEmployeenotificationOptionsQuery } from 'apis/Employee/EmployeeApi';
import { useEffect } from 'react';
import { NotificationReducer } from 'reducers/appReducers/Employee/Notification';
import { NotificationTypes } from 'types/Employee/EmployeeNotification';
import { useUpdateNotificationOptionsEmployeeMutation } from 'apis/Employee/EmployeeApi';
const initialState: NotificationTypes = {
  enableSMSForOnline: false,
  enableSMSForOther: false,
  enableEmailForOnline: false,
  enableWhatsappForNewMessages: false,
};

export const EmployeeNotification = () => {
  const [state, dispatch] = useReducer(NotificationReducer, initialState);
  const [dispatchCompleted, setDispatchCompleted] = useState(false);
  const { id } = useParams();
  const [updateNotification] = useUpdateNotificationOptionsEmployeeMutation();
  const {
    data: employeeNotification,
    error,
    isLoading,
  } = useGetEmployeenotificationOptionsQuery({ id });
  useEffect(() => {
    if (dispatchCompleted) {
      submit();
    }
    return () => {
      setDispatchCompleted(false);
    };
  }, [dispatchCompleted]);
  useEffect(() => {
    if (employeeNotification) {
      dispatch({
        type: 'UPDATE_ENABLE_SMS_ONLINE',
        payload: employeeNotification.enableSMSForOnline,
      });
      dispatch({
        type: 'UPDATE_ENABLE_FOR_OTHER',
        payload: employeeNotification.enableSMSForOther,
      });
      dispatch({
        type: 'UPDATE_ENABLE_EMAIL_ONLINE',
        payload: employeeNotification.enableEmailForOnline,
      });
      dispatch({
        type: 'UPDATE_ENABLE_WHATS_APP_FOR_NEW_MESSAGES',
        payload: employeeNotification.enableWhatsappForNewMessages,
      });
    }
  }, [employeeNotification]);
  const submit = async () => {
    const notifRes = await updateNotification({
      id: id,
      notificationOptions: state,
    });
  };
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
                checked={state.enableSMSForOnline}
                onChange={() => {
                  dispatch({
                    type: 'UPDATE_ENABLE_SMS_ONLINE',
                    payload: !state.enableSMSForOnline,
                  });
                  setDispatchCompleted(true);
                }}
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
                checked={state.enableSMSForOther}
                onChange={() => {
                  dispatch({
                    type: 'UPDATE_ENABLE_FOR_OTHER',
                    payload: !state.enableSMSForOther,
                  });
                  setDispatchCompleted(true);
                }}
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
                checked={state.enableEmailForOnline}
                onChange={() => {
                  dispatch({
                    type: 'UPDATE_ENABLE_EMAIL_ONLINE',
                    payload: !state.enableEmailForOnline,
                  });
                  setDispatchCompleted(true);
                }}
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
                checked={state.enableWhatsappForNewMessages}
                onChange={() => {
                  dispatch({
                    type: 'UPDATE_ENABLE_WHATS_APP_FOR_NEW_MESSAGES',
                    payload: !state.enableWhatsappForNewMessages,
                  });
                  setDispatchCompleted(true);
                }}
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
