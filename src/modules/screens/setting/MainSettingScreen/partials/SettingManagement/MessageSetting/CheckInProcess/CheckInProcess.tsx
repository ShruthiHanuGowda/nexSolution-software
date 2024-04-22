import { useState, useRef } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
  Modal
} from '@flyksoft/design/components';
import { MessageSettingSidebar } from '../MessageSettingSidebar/MessageSettingSidebar';
import { WarningModal } from '@flyksoft/modules/Components/WarningModal/WarningModal';
import { SendCheckIn } from './partials/SendCheckIn/SendCheckIn';
import { SendCustomer } from './partials/SendCustomer/SendCustomer';
import { SendTextMessage } from './partials/SendTextMessage/SendTextMessage';
import { TextInfoDrawer } from '@flyksoft/modules/Components/TextInfoDrawer/TextInfoDrawer';
import { Switch, FormControlLabel } from '@flyksoft/design/components';
import { EmailToCustomerDrawer } from './partials/EmailToCustomerDrawer/EmailToCustomerDrawer';
import { NoneCustomizableTextInfoDrawer } from '@flyksoft/modules/Components/NoneCustomizableTextInfoDrawer/NoneCustomizableTextInfoDrawer';
import { Send } from './partials/Send/Send';

interface ISendOption {
  value: string;
  disable: boolean;
  onClikc: () => void;
}

export const CheckInProcess = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [emailDrawer, setEmailDrawer] = useState(false);
  const [textMessageDrawer, setTextMessageDrawer] = useState(false);
  const [textProviderDrawer, setTextProviderDrawer] = useState(false);
  const [addCustomer, setAddCustomer] = useState(false);
  const [chosenOptions, setChosenOptions] = useState<ISendOption>([]);
  const [showFilter, setShowFilter] = useState(false);

  const handleClose = () => {
    setOpen(false);
  }

  const [sendOption, setSendOption] = useState([
    {
      value: 'Text message to customer to check-in as waiting',
      disabled: false,
      onClick: () => setEmailDrawer(true),
    },
    {
      value: 'Email to customer to check-in as waiting',
      disabled: false,
      onClick: () => setTextMessageDrawer(true),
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
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Check-In Process
              </Body2>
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
            <SendTextMessage
              TextProviderClick={() => setTextProviderDrawer(true)}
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
            <SendCustomer />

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
        message='Your appointment starts soon. When you arrive, please check in here: 
https://flyksoft.com/vnj902'
        title="Text message to customer to check-in as waiting"
        configElements={
          <>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={addCustomer}
                  onChange={() => setAddCustomer(!addCustomer)}
                />
              }
              label='Ask customers to wait outside'
            />
            <Body2 mt={1}>
              This also applies to check-in emails
            </Body2>
          </>
        }

        onClose={() => setTextMessageDrawer(false)}
      />
      <EmailToCustomerDrawer
        open={emailDrawer}
        onClose={() => setEmailDrawer(false)}
      />
      <NoneCustomizableTextInfoDrawer
        open={textProviderDrawer}
        onClose={() => setTextProviderDrawer(false)}
        message='Your 5:10 PM appointment is waiting. customer name: John Smith'
        title='Text message to service provider'

      />
    </>
  );
};
