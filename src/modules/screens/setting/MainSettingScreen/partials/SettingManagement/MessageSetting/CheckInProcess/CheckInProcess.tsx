import { InputText } from '@flyksoft/design';
import {
  Body1,
  Body2,
  Box,
  Button,
  Grid,
  Modal
} from '@flyksoft/design/components';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { MessageCloudIconSvg, MessageIconSvg } from '@flyksoft/icons/svg';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import { NoneCustomizableTextInfoDrawer } from '@flyksoft/modules/Components/NoneCustomizableTextInfoDrawer/NoneCustomizableTextInfoDrawer';
import { TextInfoDrawer } from '@flyksoft/modules/Components/TextInfoDrawer/TextInfoDrawer';
import { WarningModal } from '@flyksoft/modules/Components/WarningModal/WarningModal';
import { SwitchChangerLongType } from '@flyksoft/modules/screens/employees/MainEmployeesScreen/partials/EmployeeManegment/partials/EmployeeInfo/partials/SwitchChangerLongType/SwitchChangerLongType';
import { Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageSettingSidebar } from '../MessageSettingSidebar/MessageSettingSidebar';
import { EmailToCustomerDrawer } from './partials/EmailToCustomerDrawer/EmailToCustomerDrawer';
import { EmailToCustomerNotifyDrawer } from './partials/EmailToCustomerNotifyDrawer/EmailToCustomerNotifyDrawer';
import { Send } from './partials/Send/Send';

interface ISendOption {
  value: string;
  disabled: boolean;
  onClick: () => void;
  Icon: React.ReactNode;
}

export const CheckInProcess = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [emailDrawer, setEmailDrawer] = useState(false);
  const [textMessageDrawer, setTextMessageDrawer] = useState(false);
  const [textMessageProviderDrawer, setTextMessageProviderDrawer] = useState(false);
  const [textMessagePhoneNumberDrawer, setTextMessagePhoneNumberDrawer] = useState(false);
  const [textNotifyDrawer, setTextNotifyDrawer] = useState(false);
  const [emailNotifyDrawer, setEmailNotifyDrawer] = useState(false);
  const [textMessageCheckedIn, setTextMessageCheckedIn] = useState(false);
  const [addCustomer, setAddCustomer] = useState(false);
  const [chosenOptions, setChosenOptions] = useState<ISendOption>([]);
  const [showFilter, setShowFilter] = useState(false);
  const [editEmail, setEditEmail] = useState(false);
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
        const response = await axios.get(`${BASE_URL}/messageSettings/checkInProcess`, {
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


  const [sendOption, setSendOption] = useState<ISendOption[]>([
    {
      value: 'Text message to customer to check-in as waiting',
      disabled: false,
      onClick: () => setTextMessageDrawer(true),
      Icon: <MessageCloudIconSvg />
    },
    {
      value: 'Email to customer to check-in as waiting',
      disabled: false,
      onClick: () => setEmailDrawer(true),
      Icon: <MessageIconSvg />
    },
  ]);

  const sendOptionClickHandler = (value) => {
    setShowFilter(false);
    const sendOptionItem = sendOption.find((item) => item.value === value);
    setSendOption((prevState) => prevState.filter((val) => val.value !== value));
    setChosenOptions((prevState) => ([...prevState, sendOptionItem]))
  };

  const sendOptionDeleteHandler = (value) => {
    const sendOptionItem = chosenOptions.find((item) => item.value === value)
    setChosenOptions((prevState) => prevState.filter((val) => val.value !== value));
    setSendOption((prevState) => [...prevState, sendOptionItem]);
  };

  const [chosenWaitingOptions, setChosenWaitingOptions] = useState<ISendOption[]>([

  ]);
  const [sendOptionWaiting, setSendOptionWaiting] = useState<ISendOption[]>([
    {
      value: 'Text message to service provider',
      disabled: false,
      onClick: () => setTextMessageProviderDrawer(true),
      Icon: <MessageCloudIconSvg />,
    },
    {
      value: 'Text message to specific phone numbers',
      disabled: false,
      onClick: () => setTextMessagePhoneNumberDrawer(true),
      Icon: <MessageCloudIconSvg />
    },
  ]);

  const sendOptionWaitingClickHandler = (value: string) => {
    setShowFilter(false);
    const sendOptionItem = sendOptionWaiting.find((item) => item.value === value);
    setSendOptionWaiting((prevState) => prevState.filter((val) => val.value !== value));
    setChosenWaitingOptions((prevState) => ([...prevState, sendOptionItem]));
  };

  const sendOptionWaitingDeleteHandler = (value: string) => {
    const sendOptionItem = chosenWaitingOptions.find((item) => item.value === value);
    setChosenWaitingOptions((prevState) => prevState.filter((val) => val !== sendOptionItem.value));
    setSendOptionWaiting((prevState) => [...prevState, sendOptionItem]);
  };

  const [chosenNotifyOptions, setChosenNotifyOptions] = useState<ISendOption[]>([

  ]);
  const [sendOptionNotify, setSendOptionNotify] = useState<ISendOption[]>([
    {
      value: 'Text message to customer',
      disabled: false,
      onClick: () => setTextNotifyDrawer(true),
      Icon: <MessageCloudIconSvg />
    },
    {
      value: 'Email to customer',
      disabled: false,
      onClick: () => setEmailNotifyDrawer(true),
      Icon: <MessageIconSvg />
    },
  ]);

  const sendOptionNotifyClickHandler = (value: string) => {
    setShowFilter(false);
    const sendOptionItem = sendOptionNotify.find((item) => item.value === value);
    setSendOptionNotify((prevState) => prevState.filter((val) => val.value !== value));
    setChosenNotifyOptions((prevState) => ([...prevState, sendOptionItem]));
  };

  const sendOptionNotifyDeleteHandler = (value: string) => {
    const sendOptionItem = chosenNotifyOptions.find((item) => item.value === value)
    setChosenNotifyOptions((prevState) => prevState.filter((val) => val !== sendOptionItem.value));
    setSendOptionNotify((prevState) => [...prevState, sendOptionItem]);
  };


  const [chosenCheckedInOptions, setChosenCheckedInOptions] = useState<ISendOption[]>([

  ]);
  const [sendOptionCheckedIn, setSendOptionCheckedIn] = useState<ISendOption[]>([
    {
      value: 'Text message to service provider',
      disabled: false,
      onClick: () => setTextMessageCheckedIn(true),
      Icon: <MessageCloudIconSvg />
    },
  ]);

  const sendOptionCheckedInClickHandler = (value: string) => {
    setShowFilter(false);
    const sendOptionItem = sendOptionCheckedIn.find((item) => item.value === value);
    setSendOptionCheckedIn((prevState) => prevState.filter((val) => val.value !== value));
    setChosenCheckedInOptions((prevState) => ([...prevState, sendOptionItem]));
  };

  const sendOptionCheckedInDeleteHandler = (value: string) => {
    const sendOptionItem = chosenNotifyOptions.find((item) => item.value === value)
    setChosenCheckedInOptions((prevState) => prevState.filter((val) => val !== sendOptionItem.value));
    setSendOptionCheckedIn((prevState) => [...prevState, sendOptionItem]);
  };

  const handleAllPermission = async (event) => {
    const isChecked = event.target.checked;
    setToggleSelect(isChecked);

    console.log("isChecked", isChecked, toggleSelect)
    try {
      const response = await axios.put(`${BASE_URL}/messageSettings/checkInProcess/status/sms`, {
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
      const response = await axios.put(`${BASE_URL}/messageSettings/checkInProcess/status/email`, {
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
                <Typography variant="h6" fontWeight={600} mr={2}> Check-In Process</Typography>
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
                Check-In Process
              </Body2> */}
            </Grid>
            <Grid item mt={2}>
              <Body2 fontWeight={600} fontSize={16} sx={{
                color: '#808080'
              }}>
                Configure which automated messages are sent for the check-in process.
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
                15 minutes prior to appointment time
              </Body2>
            </Grid>
            <Send
              sendOption={sendOption}
              sendOptionClickHandler={sendOptionClickHandler}
              sendOptionDeleteHandler={(value) => sendOptionDeleteHandler(value)}
              chosenOptions={chosenOptions}
              value='filterValue'
              disabled={false}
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
                When customer checks themself in as "waiting"
              </Body2>
            </Grid>
            <Send
              sendOption={sendOptionWaiting}
              sendOptionClickHandler={sendOptionWaitingClickHandler}
              sendOptionDeleteHandler={(value) => sendOptionWaitingDeleteHandler(value)}
              chosenOptions={chosenWaitingOptions}
              value='filterValue'
              disabled={false}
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
                When employee member presses “Notify” button
              </Body2>
            </Grid>
            <Send
              sendOption={sendOptionNotify}
              sendOptionClickHandler={sendOptionNotifyClickHandler}
              sendOptionDeleteHandler={(value) => sendOptionNotifyDeleteHandler(value)}
              chosenOptions={chosenNotifyOptions}
              value='filterValue'
              disabled={false}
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
                When customer is checked-in for service
              </Body2>
            </Grid>
            <Send
              sendOption={sendOptionCheckedIn}
              sendOptionClickHandler={sendOptionCheckedInClickHandler}
              sendOptionDeleteHandler={(value) => sendOptionCheckedInDeleteHandler(value)}
              chosenOptions={chosenCheckedInOptions}
              value='filterValue'
              disabled={false}
            />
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

      <TextInfoDrawer
        open={textMessageDrawer}
        onClose={() => setTextMessageDrawer(false)}
        title="Text message to customer to check-in as waiting"
        message='Your appointment starts soon. When you arrive, please check in here:  https://flyksoft.com/vnj902'
        data={{
          category: null,
          includeFormRequest: undefined,
          message: undefined
        }}
        field={''}
      //         
      //        
      //       
      //         configElements={
      //           <>
      //             <FormControlLabel
      //               sx={{
      //                 '& .MuiTypography-root': {
      //                   fontSize: '14px',
      //                   fontWeight: 600,
      //                 },
      //               }}
      //               control={
      //                 <Switch
      //                   size='medium'
      //                   checked={addCustomer}
      //                   onChange={() => setAddCustomer(!addCustomer)}
      //                 />
      //               }
      //               label='Ask customers to wait outside'
      //             />
      //             <Body2 mt={1}>
      //               This also applies to check-in emails
      //             </Body2>
      //           </>
      //         }

      //         
      />
      <EmailToCustomerDrawer
        open={emailDrawer}
        onClose={() => setEmailDrawer(false)}
      />
      <NoneCustomizableTextInfoDrawer
        open={textMessageProviderDrawer}
        onClose={() => setTextMessageProviderDrawer(false)}
        message='Your 5:10 PM appointment is waiting. customer name: John Smith'
        title='Text message to service provider'

      />

      <NoneCustomizableTextInfoDrawer
        open={textMessagePhoneNumberDrawer}
        onClose={() => setTextMessagePhoneNumberDrawer(false)}
        message='Marchella Miller is waiting for their appointment with Saniya-V at 5:25 PM.'
        title='Text message to specific phone numbers'
        configElements={<Box sx={{ display: 'flex', flexDirection: 'row' }}>
          <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            {!editEmail ?
              <Box sx={{ display: 'block' }}>
                <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                  Email recipients
                </Body2>
                <Body2 mt={2}>
                  None
                </Body2>
              </Box> :
              <>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', flexDirection: 'row' }}>
                  <Box>
                    <Body2 mb={2} fontWeight={500} fontSize={13}>
                      Recipients
                    </Body2>
                    <InputText size="small" placeholder='Enter phone number' />
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                    <Button variant='outlined' onClick={() => setEditEmail(false)}>
                      Cancel
                    </Button>
                    <Button
                      sx={{ borderRadius: '10px !important', px: 4 }}
                      variant='contained'
                    >
                      Save
                    </Button>
                  </Box>
                </Box>
                <Body2 fontSize={12} fontWeight={500} mt={-2}>
                  Enter phone number, separated by commas
                </Body2>
              </>
            }
          </Box>
          {!editEmail && <EditButton onClick={() => setEditEmail(true)} />}
        </Box>}
      />

      <EmailToCustomerNotifyDrawer
        open={emailNotifyDrawer}
        onClose={() => setEmailNotifyDrawer(false)}
      />

      <NoneCustomizableTextInfoDrawer
        open={textMessageCheckedIn}
        onClose={() => setTextMessageCheckedIn(false)}
        message='Your 5:10 PM appointment is here. customer name: John Smith'
        title='Text message to service provider'
      />
    </>
  );
};
