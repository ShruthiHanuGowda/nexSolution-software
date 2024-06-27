import {
  Body2,
  Box,
  FormControlLabel,
  Grid,
  Modal,
  Switch
} from '@flyksoft/design/components';
import { MessageCloudIconSvg, MessageIconSvg } from '@flyksoft/icons/svg';
import { SendInfoToClientBox } from '@flyksoft/modules/Components/SendInfoToClientBox/SendInfoToClientBox';
import { TextInfoDrawer as TextInfodrawerGeneral } from '@flyksoft/modules/Components/TextInfoDrawer/TextInfoDrawer';
import { WarningModal } from '@flyksoft/modules/Components/WarningModal/WarningModal';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { MSABDeleteReminderToGroupApi, MSABTextReminderOptionsApi } from 'apis/settings/messageSetting/Appointment Booked/AppointmentBookedApi';
import { useMessageSettingsAppointmentBooked } from 'apis/settings/messageSetting/Appointment Booked/UseAppointmentBooked';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useState } from 'react';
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
  feild: any

}>({
  open: false,
  type: '',
  feild: ''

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

  const { data: AppointmentBookedData, refetch: AppointmentBookedDataRefetch } = useMessageSettingsAppointmentBooked()
  const handleClose = () => {
    setOpen(false);
  };

  const [chosenReminderOptions, setChosenReminderOptions] = useState<ISendOption[]>([

  ]);
  const [sendOptionReminder, setSendOptionReminder] = useState<ISendOption[]>([
    {
      value: 'First Email reminder to customer',
      feild: 'firstReminderEmail',
      disabled: false,
      onClick: () => setEmailReminder({ nubmer: 1, show: true }),
      Icon: <MessageIconSvg />,
    },
    {
      value: 'First Text message reminder to customer',
      feild: 'firstReminderText',
      disabled: false,
      onClick: () => setTextReminder({ number: 1, show: true }),
      Icon: <MessageCloudIconSvg />,
    },
    {
      value: 'Second Email reminder to customer',
      feild: 'secondReminderEmail',
      disabled: false,
      onClick: () => setEmailReminder({ nubmer: 2, show: true }),
      Icon: <MessageIconSvg />,
    },
    {
      value: 'Second Text message reminder to customer',
      feild: 'secondReminderText',
      disabled: false,
      onClick: () => setTextReminder({ number: 2, show: true }),
      Icon: <MessageCloudIconSvg />,
    },
    {
      value: 'Email to customer to request confirmation',
      feild: 'confirmationEmail',
      disabled: false,
      onClick: () => setEmailConfirmDrawer(true),
      Icon: <MessageIconSvg />,
    },
    {
      value: 'Text message to customer to request confirmation',
      feild: 'confirmationText',
      disabled: false,
      onClick: () => setTextConfirmDrawer(true),
      Icon: <MessageCloudIconSvg />,
    },
  ]);

  const sendOptionReminderClickHandler = async (value: string) => {

    // if (chosenReminderOptions.length >= 2) {
    //   setOpen(true);
    //   return;
    // }
    const sendOptionItem = sendOptionReminder.find((item) => item.value === value);
    try {
      // sendOptionItem && await MSABAddReminderToGroupApi({ feild: sendOptionItem.feild, category: 0 })
      setSendOptionReminder((prevState) => prevState.filter((val) => val.value !== value));
      setChosenReminderOptions((prevState: any) => ([...prevState, sendOptionItem]));
      setAlert({
        open: true,
        message: `${String(sendOptionItem?.feild)} add successfully!'}`,
        severity: 'success',
      });
    } catch (error) {

    }

  };

  const sendOptionReminderDeleteHandler = async (value: string) => {

    const sendOptionItem = chosenReminderOptions.find((item) => item.value === value)

    try {
      sendOptionItem && await MSABDeleteReminderToGroupApi(sendOptionItem?.feild)
      setChosenReminderOptions((prevState) => prevState.filter((val) => val.value !== sendOptionItem?.value));
      setSendOptionReminder((prevState: any) => [...prevState, sendOptionItem]);
      setAlert({
        open: true,
        message: `${String(sendOptionItem?.feild)} remove successfully!'}`,
        severity: 'success',
      });
    } catch (error) {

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
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Appointment Booked
              </Body2>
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
            <When />
            <SendInfoToClientBox
              sendOption={sendOptionReminder}
              sendOptionClickHandler={sendOptionReminderClickHandler}
              sendOptionDeleteHandler={(value) => sendOptionReminderDeleteHandler(value)}
              chosenOptions={chosenReminderOptions}
              value='filterValue'
              disabled={false}
            />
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
                  feild={'appointmentBooked.firstReminderEmail'}
                  open={emailReminder.show}
                  onClose={() => { setEmailReminder({ ...emailReminder, show: false }); AppointmentBookedDataRefetch() }}
                />}
              {emailReminder.nubmer === 2 &&
                <EmailReminderDrawer
                  feild={'appointmentBooked.secondReminderEmail'}
                  data={AppointmentBookedData.secondReminderEmail}
                  open={emailReminder.show}
                  onClose={() => { setEmailReminder({ ...emailReminder, show: false }); AppointmentBookedDataRefetch() }}
                />}



              {
                textReminder.number === 1 &&
                <TextInfodrawerGeneral
                  open={textReminder.show}
                  feild={"firstReminderText"}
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
                  feild={"secondReminderText"}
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
                  feild={"confirm"}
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




    </>
  );
};
