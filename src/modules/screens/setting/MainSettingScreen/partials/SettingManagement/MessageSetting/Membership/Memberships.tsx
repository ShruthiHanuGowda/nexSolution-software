import {
  Body1,
  Body2,
  Box,
  Grid,
} from '@flyksoft/design/components';
import { BASE_URL } from '@flyksoft/helpers/constants';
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
import { CancleledSend } from './partials/CanceldSend/CanceldSend';
import { RenewalSend } from './partials/RenewalSend/RenewalSend';
import { StartedSend } from './partials/StartedSend/StartedSend';
import { SuccessfulSend } from './partials/SuccessfulSend/SuccessfulSend';

export const Memberships = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [toggleSelect, setToggleSelect] = useState(false);
  const [toggleEmailSelect, setEmailToggleSelect] = useState(false);
  const { t } = useTranslation();
  const loginResponse = useAtomValue(loginResponseAtom);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/messageSettings/memberships`, {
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
      const response = await axios.put(`${BASE_URL}/messageSettings/memberships/status/sms`, {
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
      const response = await axios.put(`${BASE_URL}/messageSettings/memberships/status/email`, {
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
          <Grid container direction={"column"} mt={4} ml={4} sx={{ justifyContent: "space-between" }}>
            <Grid item sx={{
              width: '700px', // or adjust as needed
              [theme.breakpoints.down('sm')]: {
                width: 'auto',
              },
              display: 'flex',
              alignItems: 'center',
            }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
                <Typography variant="h6" fontWeight={600} mr={2}>Memberships</Typography>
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
                Memberships
              </Body2> */}
            </Grid>
            <Grid item mt={2}>
              <Body2 fontWeight={600} fontSize={16} sx={{
                color: '#808080'
              }}>
                Customize messages for memberships.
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
                Membership was started
              </Body2>
            </Grid>
            <StartedSend />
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
                10 days before renewal
              </Body2>
            </Grid>
            <RenewalSend />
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
                Membership renewal was successful
              </Body2>
            </Grid>
            <SuccessfulSend />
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
                Membership was canceled
              </Body2>
            </Grid>
            <CancleledSend />
            <Grid mt={4} item
              sx={{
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
              <Body2 fontWeight={600} fontSize={16} sx={{
                color: '#808080'
              }}>
                Membership was canceled
              </Body2>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
