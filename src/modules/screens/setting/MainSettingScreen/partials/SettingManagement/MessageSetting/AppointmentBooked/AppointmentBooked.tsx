import {
  Body1,
  Body2,
  Box,
  FormControlLabel,
  Grid,
  Modal,
  Switch
} from '@flyksoft/design/components';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { CloseSvg, MessageCloudIconSvg, MessageIconSvg } from '@flyksoft/icons/svg';
import { SendInfoToClientBox } from '@flyksoft/modules/Components/SendInfoToClientBox/SendInfoToClientBox';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { TextInfoDrawer as TextInfodrawerGeneral } from '@flyksoft/modules/Components/TextInfoDrawer/TextInfoDrawer';
import { WarningModal } from '@flyksoft/modules/Components/WarningModal/WarningModal';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { SwitchChangerLongType } from '@flyksoft/modules/screens/employees/MainEmployeesScreen/partials/EmployeeManegment/partials/EmployeeInfo/partials/SwitchChangerLongType/SwitchChangerLongType';
import { Backdrop, Button, Fade, Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { MSABAddReminderToGroupApi, MSABDeleteReminderToGroupApi, MSABMoveReminderToGroupApi, MSABTextReminderOptionsApi } from 'apis/settings/messageSetting/Appointment Booked/AppointmentBookedApi';
import { useMessageSettingsAppointmentBooked } from 'apis/settings/messageSetting/Appointment Booked/UseAppointmentBooked';
import axios from 'axios';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { ISendOption } from 'types/ISendOption';
import { MessageSettingSidebar } from '../MessageSettingSidebar/MessageSettingSidebar';
import { EmailConfirmationDrawer } from './partials/EmailConfirmationDrawer/EmailConfirmationDrawer';
import { EmailReminderDrawer } from './partials/EmailReminderDrawer/EmailReminderDrawer';
import { InfoDrawer } from './partials/InfoDrawer/InfoDrawer';
import { InternalNotificationDrawer } from './partials/InternalNotificationDrawer/InternalNotificationDrawer';
import { Send } from './partials/Send/Send';
import { SendExampleEmailModal } from './partials/SendExampleEmailModal/SendExampleEmailModal';
import { TextInfoDrawer } from './partials/TextInfoDrawer/TextInfoDrawer';
import { When } from './partials/When/When';

export const sendText = atom<{
  open: boolean;
  type: string;
  field: any
}>({
  open: false,
  type: '',
  field: ''

});

export const AppointmentBookedPage = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [openDrawer, setOpenDrawer] = useState(false);
  const [textDrawer, setTextDrawer] = useState(false);
  const [internalDrawerOnlineBooking, setinternalDrawerOnlineBooking] = useState(false);
  const [internalDraweremployeeBooking, setinternalDraweremployeeBooking] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSendExample, setOpenSendExample] = useState(false);
  const [emailConfirmDrawer, setEmailConfirmDrawer] = useState(false);
  const [textConfirmDrawer, setTextConfirmDrawer] = useState(false);
  const [emailReminder, setEmailReminder] = useState({ show: false, nubmer: 1 });
  const [textReminder, setTextReminder] = useState({ show: false, number: 1 });
  const setAlert = useSetAtom(alertAtom);
  const [sendTextDrawer, setSendTextDrawer] = useAtom(sendText);
  const [categorySelect, setcategorySelect] = useState('0')
  const [moveCategory, setmoveCategory] = useState({ category: '0', show: false, value: '' })
  const [chosenReminderOptions, setChosenReminderOptions] = useState<ISendOption[]>([]);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const [sendOptionReminder, setSendOptionReminder] = useState<ISendOption[]>([
    {
      value: 'First Email reminder to customer',
      field: 'firstReminderEmail',
      disabled: false,
      onClick: () => setEmailReminder({ nubmer: 1, show: true }),
      Icon: <MessageIconSvg />,
      category: null,
    },
    {
      value: 'First Text message reminder to customer',
      field: 'firstReminderText',
      disabled: false,
      onClick: () => setTextReminder({ number: 1, show: true }),
      Icon: <MessageCloudIconSvg />,
      category: null,

    },
    {
      value: 'Second Email reminder to customer',
      field: 'secondReminderEmail',
      disabled: false,
      onClick: () => setEmailReminder({ nubmer: 2, show: true }),
      Icon: <MessageIconSvg />,
      category: null,

    },
    {
      value: 'Second Text message reminder to customer',
      field: 'secondReminderText',
      disabled: false,
      onClick: () => setTextReminder({ number: 2, show: true }),
      Icon: <MessageCloudIconSvg />,
      category: null,

    },
    {
      value: 'Email to customer to request confirmation',
      field: 'confirmationEmail',
      disabled: false,
      onClick: () => setEmailConfirmDrawer(true),
      Icon: <MessageIconSvg />,
      category: null,

    },
    {
      value: 'Text message to customer to request confirmation',
      field: 'confirmationText',
      disabled: false,
      onClick: () => setTextConfirmDrawer(true),
      Icon: <MessageCloudIconSvg />,
      category: null,

    },
  ]);
  const [toggleSelect, setToggleSelect] = useState(false);
  const [toggleEmailSelect, setEmailToggleSelect] = useState(false);
  const { t } = useTranslation();
  const { data: AppointmentBookedData, isLoading, isFetching, isFetched, refetch: AppointmentBookedDataRefetch } = useMessageSettingsAppointmentBooked()

  console.log("dataavailable", AppointmentBookedData)

  const handleClose = () => {
    setOpen(false);
  };

  const sendOptionReminderClickHandler = async (value: string, category: any, isNew: boolean = false) => {
    const sendOptionItem = sendOptionReminder.find((item) => item.value === value);
    try {
      if (isNew) {
        sendOptionItem && await MSABAddReminderToGroupApi({ field: sendOptionItem.field, category: category })
        setSendOptionReminder((prevState) => prevState.filter((val) => val.value !== value));
        if (!chosenReminderOptions.find(item => item.field === sendOptionItem?.field))
          sendOptionItem && setChosenReminderOptions((prevState: any) => ([...prevState, { ...sendOptionItem, category: category }]));
        setAlert({
          open: true,
          message: `${String(sendOptionItem?.field)} add successfully!'}`,
          severity: 'success',
        });
      } else {
        setSendOptionReminder((prevState) => prevState.filter((val) => val.value !== value));
        if (!chosenReminderOptions.find(item => item.field === sendOptionItem?.field))
          sendOptionItem && setChosenReminderOptions((prevState: any) => ([...prevState, { ...sendOptionItem, category: category }]));
      }
    } catch (error) {
    }
  };

  const sendOptionReminderDeleteHandler = async (value: string) => {
    const sendOptionItem = chosenReminderOptions.find((item) => item.value === value)
    try {
      sendOptionItem && await MSABDeleteReminderToGroupApi(sendOptionItem?.field)
      setChosenReminderOptions((prevState) => prevState.filter((val) => val.value !== sendOptionItem?.value));
      setSendOptionReminder((prevState: any) => [...prevState, sendOptionItem]);
      // await setChosenReminderOptions([])
      setAlert({
        open: true,
        message: `${String(sendOptionItem?.field)} remove successfully!'}`,
        severity: 'success',
      });
      // AppointmentBookedDataRefetch();
    } catch (error) {
    }
  };

  // useEffect(() => {
  //   const fetchStatuses = async () => {
  //     try {
  //       // Fetch both SMS and Email status
  //       const smsResponse = await axios.get(`${BASE_URL}/messageSettings/appointmentBooked/status/sms`);
  //       const emailResponse = await axios.get(`${BASE_URL}/emailSettings/appointmentBooked/status/email`);

  //       // Assuming the API response returns an object with a 'status' property
  //       setToggleSelect(smsResponse.data.status);
  //       setEmailToggleSelect(emailResponse.data.status);
  //     } catch (err) {
  //       console.error('Error fetching statuses:', err);
  //     }
  //   };

  //   fetchStatuses();
  // }, []);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/messageSettings/appointmentBooked`, {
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
      const response = await axios.put(`${BASE_URL}/messageSettings/appointmentBooked/status/sms`, {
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
      const response = await axios.put(`${BASE_URL}/messageSettings/appointmentBooked/status/email`, {
        // You can include any payload you want to send
        status: isChecked,
      });

      console.log('API response:', response.data); // Handle the response as needed
    } catch (error) {
      console.error('Error calling API:', error);
      // Optionally, handle the error (e.g., show a notification)
    }
  };

  const sendOptionReminderMoveHandler = async (value: string) => {
    console.log(value)
    setmoveCategory({ ...moveCategory, show: true, value: value })// const sendOptionItem = chosenReminderOptions.find((item) => item.value === value)
  };

  useEffect(() => {
    if (AppointmentBookedData && !isFetching) {
      if ((AppointmentBookedData?.firstReminderEmail.category) !== null && (AppointmentBookedData?.firstReminderEmail.category) >= 0) {
        sendOptionReminderClickHandler('First Email reminder to customer', AppointmentBookedData.firstReminderEmail.category, false)
      }
      if ((AppointmentBookedData?.firstReminderText.category) !== null && (AppointmentBookedData?.firstReminderText.category) >= 0) {
        sendOptionReminderClickHandler('First Text message reminder to customer', (AppointmentBookedData?.firstReminderText.category))
      }
      if ((AppointmentBookedData?.secondReminderEmail.category) !== null && (AppointmentBookedData?.secondReminderEmail.category) >= 0) {
        sendOptionReminderClickHandler('Second Email reminder to customer', AppointmentBookedData?.secondReminderEmail.category)
      }
      if ((AppointmentBookedData?.secondReminderText.category) !== null && (AppointmentBookedData?.secondReminderText.category) >= 0) {
        sendOptionReminderClickHandler('Second Text message reminder to customer', AppointmentBookedData?.secondReminderText.category)
      }
      if ((AppointmentBookedData?.confirmationEmail.category) !== null && (AppointmentBookedData?.confirmationEmail.category) >= 0) {
        sendOptionReminderClickHandler('Email to customer to request confirmation', AppointmentBookedData?.confirmationEmail.category)
      }
      if ((AppointmentBookedData?.confirmationText.category) !== null && (AppointmentBookedData?.confirmationText.category) >= 0) {
        sendOptionReminderClickHandler('Text message to customer to request confirmation', AppointmentBookedData?.confirmationText.category)
      }
    }
  }, [
    AppointmentBookedData, isFetching])
  useEffect(() => {
    console.log(chosenReminderOptions && chosenReminderOptions.filter(item => { String(item.category) === String(categorySelect) }), sendOptionReminder)
  }, [categorySelect])

  useEffect(() => {
    console.log(chosenReminderOptions, chosenReminderOptions.filter(item => String(item.category) === String(categorySelect)))

  }, [chosenReminderOptions, categorySelect])

  if (isLoading)
    return <Loading />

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
            {/* <Grid item>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={600} mr={2}>Appointment Booked</Typography>
                <Box display="flex" alignItems="center" ml="auto" sx={{ marginRight: "250px" }}>
                  <SwitchChangerLongType
                    checked={toggleSelect}
                    onChange={handleAllPermission}
                    label={
                      <Body1 sx={{ fontWeight: 600, paddingRight: '-15px', paddingLeft: '-15px', ml: 2, paddingTop: "5px" }}>
                        {t('SMS')}
                      </Body1>
                    }
                    subTitle={""}
                  />
                  <SwitchChangerLongType
                    checked={toggleEmailSelect}
                    onChange={handleAllEmailPermission}
                    label={
                      <Body1 sx={{ fontWeight: 600, paddingRight: '-15px', paddingLeft: '-15px', paddingTop: "5px" }}>
                        {t('Email')}
                      </Body1>
                    }
                    subTitle={""}
                  />
                </Box>
              </Box>
            </Grid> */}
            <Grid
              // mt={4}
              item
              sx={{
                width: '700px', // or adjust as needed
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
                <Typography variant="h6" fontWeight={600}>
                  Appointment Booked
                </Typography>
                <Box display="flex" alignItems="center" ml="auto">
                  <SwitchChangerLongType
                    checked={toggleSelect}
                    onChange={handleAllPermission}
                    label={
                      <Body1 sx={{ fontWeight: 500, paddingX: '2px', paddingTop: "5px", marginRight: '2px' }}>
                        {t('SMS')}
                      </Body1>
                    }
                    subTitle=""
                  />
                  <Box sx={{ mx: 1 }} /> {/* Spacer */}
                  <SwitchChangerLongType
                    checked={toggleEmailSelect}
                    onChange={handleAllEmailPermission}
                    label={
                      <Body1 sx={{ fontWeight: 600, paddingX: '-15px', paddingTop: "5px" }}>
                        {t('Email')}
                      </Body1>
                    }
                    subTitle=""
                  />
                </Box>
              </Box>
            </Grid>


            <Grid item mt={2}>
              <Body2 fontWeight={600} fontSize={16} sx={{
                color: '#808080'
              }}>
                Configure which automated messages are sent after an appointment is booked.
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
                Immediately when booked
              </Body2>
            </Grid>
            {AppointmentBookedData &&
              <Send
                AppointmentBookedData={AppointmentBookedData}
                TextMessageClick={() => setTextDrawer(true)}
                EmailMessageClick={() => setOpenDrawer(true)}
                internalDrawerOnlineBooking={() => setinternalDrawerOnlineBooking(true)}
                internalDraweremployeeBooking={() => setinternalDraweremployeeBooking(true)}
              />}
            <Body2 mt={3} ml={2} fontSize={13} fontWeight={500}>
              When
            </Body2>
            <When categorySelect={categorySelect} setcategorySelect={setcategorySelect} />
            {categorySelect && <>
              <SendInfoToClientBox
                sendOption={sendOptionReminder}
                sendOptionClickHandler={(e) => sendOptionReminderClickHandler(e, categorySelect, true)}
                sendOptionDeleteHandler={(value) => sendOptionReminderDeleteHandler(value)}
                sendOptionReminderMoveHandler={(value) => sendOptionReminderMoveHandler(value)}

                chosenOptions={chosenReminderOptions.filter(item => String(item.category) === String(categorySelect))}
                value='filterValue'
                disabled={false}
              />
            </>}
            <Typography mt={3}>
              To manage messages related to check-in go to
              <span style={{
                color: '#5546A0',
                width: 'fit-content',
                borderBottom: '1px solid #5546A0',
                marginLeft: '5px',
                fontSize: '16px',
                fontWeight: '500'
              }} >
                Check-In Process
              </span>
            </Typography>
            <Box my={4} ml={1} sx={{ display: 'flex', flexDirection: 'row' }}>
              <Box sx={{
                backgroundColor: '#5546A0',
                borderRadius: '5rem',
                width: '1rem',
                height: '1rem'
              }} mr={2}>
              </Box>
              <Body2 fontWeight={500} fontSize={16} sx={{ color: '#808080' }}>
                Appointment time
              </Body2>
            </Box>
          </Grid>
          {AppointmentBookedData &&
            <>
              {openDrawer && <InfoDrawer
                data={AppointmentBookedData?.sendForAllBookingsEmail}
                open={openDrawer}
                onClose={() => { setOpenDrawer(false); AppointmentBookedDataRefetch() }}

              />}
              {textDrawer && <TextInfoDrawer
                data={AppointmentBookedData?.sendForAllBookingsText}
                open={textDrawer}
                onClose={() => { setTextDrawer(false); AppointmentBookedDataRefetch() }}
              />}
              {internalDrawerOnlineBooking && <InternalNotificationDrawer
                data={AppointmentBookedData.sendForOnlineBookingsOnly}
                field={'appointmentBooked.sendForOnlineBookingsOnly'}
                open={internalDrawerOnlineBooking}
                onClose={() => { setinternalDrawerOnlineBooking(false); AppointmentBookedDataRefetch() }}

              />}
              {internalDraweremployeeBooking && <InternalNotificationDrawer
                data={AppointmentBookedData?.sendForStaffMadeBookingsOnly}
                field={'appointmentBooked.sendForStaffMadeBookingsOnly'}
                open={internalDraweremployeeBooking}
                onClose={() => { setinternalDraweremployeeBooking(false); AppointmentBookedDataRefetch() }}
              />}
              {emailReminder.nubmer === 1 &&
                <EmailReminderDrawer
                  data={AppointmentBookedData.firstReminderEmail}
                  field={'appointmentBooked.firstReminderEmail'}
                  open={emailReminder.show}
                  onClose={() => { setEmailReminder({ ...emailReminder, show: false }); AppointmentBookedDataRefetch() }}
                />}
              {emailReminder.nubmer === 2 &&
                <EmailReminderDrawer
                  field={'appointmentBooked.secondReminderEmail'}
                  data={AppointmentBookedData.secondReminderEmail}
                  open={emailReminder.show}
                  onClose={() => { setEmailReminder({ ...emailReminder, show: false }); AppointmentBookedDataRefetch() }}
                />}
              {
                textReminder.number === 1 &&
                <TextInfodrawerGeneral
                  open={textReminder.show}
                  field={"firstReminderText"}
                  data={AppointmentBookedData.firstReminderText}
                  message={`Reminder: Your appointment at test is tomorrow, March 19 at 10:24 AM.Address: Qatar, Sheikh Mohammed bin Rashid Blvd, Dubai.Click here to reschedule or cancel: https://flyksoft.com/hki361`}
                  title="Text message reminder to customer"
                  configElements={
                    <>
                      <FormControlLabel
                        sx={{
                          '& .MuiTypography-root': {
                            fontSize: '16px',
                            fontWeight: 400,
                          },
                        }}
                        control={
                          <Switch
                            value={AppointmentBookedData.firstReminderText.includeFormRequest}
                            size='medium'
                            onChange={() => MSABTextReminderOptionsApi({ field: "firstReminderText", includeFormRequest: !AppointmentBookedData.firstReminderText.includeFormRequest })}
                          />
                        }
                        label='Include form requests'
                      />
                    </>
                  }
                  onClose={() => { setTextReminder({ ...textReminder, show: false }); AppointmentBookedDataRefetch() }}
                />
              }
              {
                textReminder.number === 2 &&
                <TextInfodrawerGeneral
                  data={AppointmentBookedData.secondReminderText}
                  field={"secondReminderText"}
                  open={textReminder.show}
                  message='Reminder: Your appointment at test is tomorrow, March 19 at 10:24 AM.Address: Qatar, Sheikh Mohammed bin Rashid Blvd, Dubai.Click here to reschedule or cancel: https://flyksoft.com/hki361'
                  title="Text message reminder to customer"
                  configElements={
                    <>
                      <FormControlLabel
                        sx={{
                          '& .MuiTypography-root': {
                            fontSize: '16px',
                            fontWeight: 400,
                          },
                        }}
                        control={
                          <Switch
                            value={AppointmentBookedData.secondReminderText.includeFormRequest}
                            size='medium'
                            onChange={() => MSABTextReminderOptionsApi({ field: "secondReminderText", includeFormRequest: !AppointmentBookedData.secondReminderText.includeFormRequest })}
                          />
                        }
                        label='Include form requests'
                      />
                    </>
                  }
                  onClose={() => { setTextReminder({ ...textReminder, show: false }); AppointmentBookedDataRefetch() }}
                />
              }
              {emailConfirmDrawer &&
                <EmailConfirmationDrawer
                  data={AppointmentBookedData.confirmationEmail}
                  open={emailConfirmDrawer}
                  onClose={() => { setEmailConfirmDrawer(false); AppointmentBookedDataRefetch() }}
                />
              }

              {
                textConfirmDrawer && AppointmentBookedData.confirmationText && <TextInfodrawerGeneral
                  open={textConfirmDrawer}
                  data={AppointmentBookedData.confirmationText}

                  message='Please confirm your appointment at test: Monday, March 18 at 11:34 PM.
         Click to Confirm:
         https://mangomint.co/POPvts'
                  title="Text message to customer to request confirmation"
                  onClose={() => { setTextConfirmDrawer(false); AppointmentBookedDataRefetch() }}
                  field={"confirmationText"}
                />
              }
            </>
          }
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
        <SendExampleEmailModal
          open={sendTextDrawer.open}
          type={sendTextDrawer.type}
          onClose={() => setSendTextDrawer({ ...sendTextDrawer, open: false })}
          onCancel={() => setSendTextDrawer({ ...sendTextDrawer, open: false })}
          onClick={() => setSendTextDrawer({ ...sendTextDrawer, open: false })}

        />
      </Grid>
      {
        <Modal
          aria-labelledby='transition-modal-title'
          aria-describedby='transition-modal-description'
          open={moveCategory.show}
          // onClose={() => onClose()}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >
          <Fade in={moveCategory.show}>
            <Box
              sx={{
                position: 'absolute' as 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 600,
                bgcolor: 'background.paper',
                boxShadow: 24,
                p: 4,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              }}
            >
              <Grid
                sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
              // onClick={() => onClose()}
              >
                <CloseSvg
                  style={{ width: '30px', height: '30px', cursor: 'pointer' }}
                />
              </Grid>
              <Typography
                mt={1}
                id='transition-modal-title'
                variant='h6'
                component='h2'
                fontSize={20}
                fontWeight={600}
              >
                select category
              </Typography>
              <Typography
                mt={1}
                mb={2}
                id='transition-modal-description'
                sx={{ mt: 2, color: '#808080' }}
                fontSize={16}
                fontWeight={600}
              >
              </Typography>
              <Grid sx={{ width: '80%' }}>
                <When rest={{ width: '100%' }} categorySelect={categorySelect} setcategorySelect={setcategorySelect} />
              </Grid>
              <Grid
                mt={4}
                sx={{ width: '80%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}
              >
                <Button
                  sx={{ px: 6, mt: 1 }}
                  variant='outlined'
                  onClick={() => setmoveCategory({ ...moveCategory, show: false })}
                >
                  Cancel
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  onClick={async () => {
                    try {
                      await MSABMoveReminderToGroupApi({ category: categorySelect, field: String(chosenReminderOptions.find(item => item.value === moveCategory.value)?.field) });
                      setmoveCategory({ ...moveCategory, show: false });
                      window.location.reload();
                    } catch (error) {
                    }
                  }}
                >
                  Move
                </Button>
              </Grid>
            </Box>
          </Fade>
        </Modal>
      }
    </>
  );
};
