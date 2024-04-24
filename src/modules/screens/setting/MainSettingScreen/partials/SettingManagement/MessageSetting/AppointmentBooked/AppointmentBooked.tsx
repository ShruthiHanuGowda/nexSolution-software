import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
  Modal,
  Switch,
  FormControlLabel
} from '@flyksoft/design/components';
import { MessageSettingSidebar } from '../MessageSettingSidebar/MessageSettingSidebar';
import { Send } from './partials/Send/Send';
import { When } from './partials/When/When';
import { InfoDrawer } from './partials/InfoDrawer/InfoDrawer';
import { TextInfoDrawer } from './partials/TextInfoDrawer/TextInfoDrawer';
import { InternalNotificationDrawer } from './partials/InternalNotificationDrawer/InternalNotificationDrawer';
import { WarningModal } from '@flyksoft/modules/Components/WarningModal/WarningModal';
import { SendExampleEmailModal } from './partials/SendExampleEmailModal/SendExampleEmailModal';
import { SendInfoToClientBox } from '@flyksoft/modules/Components/SendInfoToClientBox/SendInfoToClientBox';
import { MessageIconSvg } from '@flyksoft/icons/svg';
import { MessageCloudIconSvg } from '@flyksoft/icons/svg';
import { Typography } from '@mui/material';
import { EmailConfirmationDrawer } from './partials/EmailConfirmationDrawer/EmailConfirmationDrawer';
import { TextInfoDrawer as TextInfodrawerGeneral } from '@flyksoft/modules/Components/TextInfoDrawer/TextInfoDrawer';
import { EmailReminderDrawer } from './partials/EmailReminderDrawer/EmailReminderDrawer';

export const AppointmentBookedPage = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [openDrawer, setOpenDrawer] = useState(false);
  const [textDrawer, setTextDrawer] = useState(false);
  const [internalDrawer, setInternalDrawer] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSendExample, setOpenSendExample] = useState(false);
  const [emailConfirmDrawer, setEmailConfirmDrawer] = useState(false);
  const [textConfirmDrawer, setTextConfirmDrawer] = useState(false);
  const [emailReminder, setEmailReminder] = useState(false);
  const [textReminder, setTextReminder] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const [chosenReminderOptions, setChosenReminderOptions] = useState<ISendOption[]>([

  ]);
  const [sendOptionReminder, setSendOptionReminder] = useState<ISendOption[]>([
    {
      value: 'Email reminder to customer',
      disabled: false,
      onClick: () => setEmailReminder(true),
      Icon: <MessageIconSvg />,
    },
    {
      value: 'Text message reminder to customer',
      disabled: false,
      onClick: () => setTextReminder(true),
      Icon: <MessageCloudIconSvg />,
    },
    {
      value: 'Email to customer to request confirmation',
      disabled: false,
      onClick: () => setEmailConfirmDrawer(true),
      Icon: <MessageIconSvg />,
    },
    {
      value: 'Text message to customer to request confirmation',
      disabled: false,
      onClick: () => setTextConfirmDrawer(true),
      Icon: <MessageCloudIconSvg />,
    },
  ]);

  const sendOptionReminderClickHandler = (value: string) => {
    if (chosenReminderOptions.length >= 2) {
      setOpen(true);
      return;
    }
    const sendOptionItem = sendOptionReminder.find((item) => item.value === value);
    setSendOptionReminder((prevState) => prevState.filter((val) => val.value !== value));
    setChosenReminderOptions((prevState) => ([...prevState, sendOptionItem]));
  };

  const sendOptionReminderDeleteHandler = (value: string) => {
    const sendOptionItem = chosenReminderOptions.find((item) => item.value === value)
    setChosenReminderOptions((prevState) => prevState.filter((val) => val !== sendOptionItem.value));
    setSendOptionReminder((prevState) => [...prevState, sendOptionItem]);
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
            <Send
              TextMessageClick={() => setTextDrawer(true)}
              EmailMessageClick={() => setOpenDrawer(true)}
              InternalClick={() => setInternalDrawer(true)}
            />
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
                marginLeft: '5px'
              }} fontSize={16} fontWeight={500}>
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
          <InfoDrawer
            open={openDrawer}
            onClose={() => setOpenDrawer(false)}
          />
          <TextInfoDrawer
            open={textDrawer}
            onClose={() => setTextDrawer(false)}
          />
          <InternalNotificationDrawer
            open={internalDrawer}
            onClose={() => setInternalDrawer(false)}
          />
          <EmailConfirmationDrawer
            open={emailConfirmDrawer}
            onClose={() => setEmailConfirmDrawer(false)}
          />
          <EmailReminderDrawer
            open={emailReminder}
            onClose={() => setEmailReminder(false)}
          />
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
          open={openSendExample}
          onClose={() => setOpenSendExample(false)}
          onCancel={() => setOpenSendExample(false)}
          onClick={() => setOpenSendExample(false)}

        />
      </Grid>

      <TextInfodrawerGeneral
        open={textConfirmDrawer}
        message='Please confirm your appointment at test: Monday, March 18 at 11:34 PM.
Click to Confirm:
https://mangomint.co/POPvts'
        title="Text message to customer to request confirmation"
        onClose={() => setTextConfirmDrawer(false)}
      />

      <TextInfodrawerGeneral
        open={textReminder}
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
                  size='medium'
                  onChange={() => setTextReminder(true)}
                />
              }
              label='Include form requests'
            />
          </>
        }
        onClose={() => setTextReminder(false)}
      />
    </>
  );
};
