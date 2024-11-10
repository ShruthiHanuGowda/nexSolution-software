import {
  Body1,
  Body2,
  Box,
  Grid,
  Modal
} from '@flyksoft/design/components';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { WarningModal } from '@flyksoft/modules/Components/WarningModal/WarningModal';
import { SwitchChangerLongType } from '@flyksoft/modules/screens/employees/MainEmployeesScreen/partials/EmployeeManegment/partials/EmployeeInfo/partials/SwitchChangerLongType/SwitchChangerLongType';
import { Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageSettingSidebar } from '../MessageSettingSidebar/MessageSettingSidebar';
import { EmailToCustomerDrawer } from './partials/EmailToCustomerDrawer/EmailToCustomerDrawer';
import { InternalNotificationDrawer } from './partials/InternalNotificationDrawer/InternalNotificationDrawer';
import { Send } from './partials/Send/Send';
import { SendWithOptions } from './partials/SendWithOptions/SendWithOptions';
import { TextMessageDrawer } from './partials/TextMessageDrawer/TextMessageDrawer';

export const WaitlistEntries = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [emailDrawer, setEmailDrawer] = useState(false);
  const [textMessageDrawer, setTextMessageDrawer] = useState(false);
  const [internalNotification, setInternalNotification] = useState(false);
  const [toggleSelect, setToggleSelect] = useState(false);
  const [toggleEmailSelect, setEmailToggleSelect] = useState(false);
  const loginResponse = useAtomValue(loginResponseAtom);
  const { t } = useTranslation();
  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/messageSettings/waitlistEntries`, {
          headers: {
            token: loginResponse?.accessToken,
            'Content-Type': 'application/json',
          },
        });
        // const emailResponse = await axios.get(`${BASE_URL}/messageSettings/appointmentBooked`, {
        //   headers: {
        //     token: loginResponse?.accessToken,
        //     'Content-Type': 'application/json',
        //   },
        // });
        console.log("responsesss", response, response.data.isActiveSms)

        setToggleSelect(response.data.isActiveSms); // Set SMS status
        setEmailToggleSelect(response.data.isActiveEmail); // Set Email status
      } catch (error) {
        console.error('Error fetching settings:', error);
        // Optionally handle the error (e.g., show a notification)
      }
    };

    fetchSettings();
  }, [loginResponse]); // Run only once on component mount


  const handleAllPermission = async (event) => {
    const isChecked = event.target.checked;
    setToggleSelect(isChecked);

    console.log("isChecked", isChecked, toggleSelect)
    try {
      const response = await axios.put(`${BASE_URL}/messageSettings/waitlistEntries/status/sms`, {
        // You can include any payload you want to send
        status: isChecked,
      });

      console.log('API response:', response.data); // Handle the response as needed
    } catch (error) {
      console.error('Error calling API:', error);
      // Optionally, handle the error (e.g., show a notification)
    }
  };

  const handleAllEmailPermission = async (event) => {
    const isChecked = event.target.checked;
    setEmailToggleSelect(isChecked);
    try {
      const response = await axios.put(`${BASE_URL}/messageSettings/waitlistEntries/status/email`, {
        // You can include any payload you want to send
        status: isChecked,
      });

      console.log('API response:', response.data); // Handle the response as needed
    } catch (error) {
      console.error('Error calling API:', error);
      // Optionally, handle the error (e.g., show a notification)
    }
  };

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <MessageSettingSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12}>
          <Grid container direction={"column"} mt={2} ml={2} sx={{ justifyContent: "space-between" }}>
            <Grid item sx={{
              width: '700px', // or adjust as needed
              [theme.breakpoints.down('sm')]: {
                width: 'auto',
              },
              display: 'flex',
              alignItems: 'center',
            }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
                <Typography variant="h6" fontWeight={600} mr={2}> Waitlist Entries</Typography>
                <Box display="flex" alignItems="center" ml="auto">
                  <SwitchChangerLongType
                    checked={toggleSelect}
                    onChange={handleAllPermission}
                    label={
                      <Body1 sx={{ fontWeight: 500, paddingX: '2px', paddingTop: "5px", marginRight: '2px' }}>
                        {t('SMS')}
                      </Body1>
                    }
                    subTitle={""}
                  />
                  <SwitchChangerLongType
                    checked={toggleEmailSelect}
                    onChange={handleAllEmailPermission}
                    label={
                      <Body1 sx={{ fontWeight: 600, paddingX: '-15px', paddingTop: "5px" }}>
                        {t('Email')}
                      </Body1>
                    }
                    subTitle={""}
                  />
                </Box>
              </Box>
              {/* <Body2 fontSize={20} fontWeight={600}>
                Waitlist Entries
              </Body2> */}
            </Grid>
            <Grid item mt={2}>
              <Body2 fontWeight={600} fontSize={16} sx={{
                color: '#808080'
              }}>
                Customize messages related to waitlist entries.
              </Body2>
            </Grid>
            <Grid mt={4} item
              sx={{
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                width: '700px',
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
                display: 'flex',
                alignItems: 'center'
              }}
              p={3}
            >
              <Box sx={{
                backgroundColor: '#5546A0',
                borderRadius: '5rem',
                width: '1rem',
                height: '1rem'
              }} mr={2}>
              </Box>
              <Body2 fontWeight={600} fontSize={16}>
                Customer was added to the waitlist
              </Body2>
            </Grid>
            <Send
              EmailClick={() => setEmailDrawer(true)}
              TextMessage={() => setTextMessageDrawer(true)}
              InternalNotification={() => setInternalNotification(true)}
            />
            <Grid mt={4} item
              sx={{
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                width: '700px',
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
                display: 'flex',
                alignItems: 'center'
              }}
              p={3}
            >
              <Box sx={{
                backgroundColor: '#5546A0',
                borderRadius: '5rem',
                width: '1rem',
                height: '1rem'
              }} mr={2}>
              </Box>
              <Body2 fontWeight={600} fontSize={16}>
                New opening for waitlist entry
              </Body2>
            </Grid>
            <SendWithOptions InternalNotifClick={() => setInternalNotification(true)} />
            <Body2
              mt={3}
              ml={1}
              sx={{
                display: 'flex',
                flexDirection: "row",
                alignItems: 'center',
                fontSize: '16px',
                fontWeight: '500'
              }}>
              To manage messages related to check-in go to
              <Box ml={.5} sx={{
                color: '#5546A0 !important'
              }} fontSize={16} fontWeight={500} sx={{ borderBottom: '1px solid #5546A0' }}>
                Check-In Process
              </Box>
            </Body2>
            <Box my={3} ml={1} sx={{ display: 'flex', flexDirection: 'row' }}>
              <Box sx={{
                backgroundColor: '#5546A0',
                borderRadius: '5rem',
                width: '1rem',
                height: '1rem'
              }} mr={2}>
              </Box>
              <Body2 fontWeight={500} fontSize={16} sx={{ color: '#808080' }}>
                Waitlist entry can be booked
              </Body2>
            </Box>
          </Grid>
        </Grid>
        <Modal open={open} onClose={handleClose}>
          <WarningModal
            title='Message cannot be added'
            subTitle='Only one text message can be sent per day.'
            buttonText='ok'
            onClose={handleClose}
            onClickHandler={handleClose}
          />
        </Modal>
      </Grid>
      <EmailToCustomerDrawer
        open={emailDrawer}
        onClose={() => setEmailDrawer(false)}
      />
      <TextMessageDrawer
        open={textMessageDrawer}
        onClose={() => setTextMessageDrawer(false)}
      />
      <InternalNotificationDrawer
        open={internalNotification}
        onClose={() => setInternalNotification(false)}
      />
    </>
  );
};
