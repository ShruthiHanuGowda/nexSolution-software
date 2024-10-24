import { Body2, Box, ButtonBase, Drawer, Subtitle2 } from '@flyksoft/design';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg, EditSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { appointmentBookedResponse } from 'apis/settings/messageSetting/Appointment Booked/AppointmentBookedApi';
import { useMSABSendForAllBookingsTextOptions } from 'apis/settings/messageSetting/Appointment Booked/UseAppointmentBooked';
import { useSetAtom } from 'jotai';
import { FunctionComponent, useState } from 'react';
import { sendText } from '../../ScheduleReschedule';
import { Customization } from './Customization';
import { Text } from './Text';

export const TextInfoDrawer: FunctionComponent<{
  open: boolean;
  onClose: () => void;
  data: appointmentBookedResponse['sendForAllBookingsText'];
}> = (props) => {
  // const [sendForAppointment, setSendForAppointment] = useState(false);
  // const [sendForBooked, setSendForBooked] = useState(false);
  // const [includeFormRequest, setIncludeFormRequest] = useState(false);
  const [customize, setCustomize] = useState(false);
  const sendTexthandler = useSetAtom(sendText);
  const [textMessage, setTextMessage] = useState(props.data.message === null ? '' : props.data.message)
  const { mutateAsync: updateTextOptions, isLoading } =
    useMSABSendForAllBookingsTextOptions();


  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'scroll',
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2>Text message to customer with appointment info</Subtitle2>
        </Box>
      </Box>
      <Box>
        <FormControlLabel
          sx={{
            marginTop: ' .5rem',
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              disabled
              sx={{ mr: 2 }}
              size='medium'
              checked={props.data.enableSendForAppointmentBookedOnline}
              onChange={() => alert('no handler')}
            />
          }
          label='Send for appointments booked online (always required)'
        />
        <FormControlLabel
          sx={{
            marginTop: ' .5rem',
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              sx={{ mr: 2 }}
              size='medium'
              checked={props.data.enableSendForAppointmentsBookedByStaff}
              onChange={() => {
                updateTextOptions({
                  enableIncludeFormRequests:
                    props.data.enableIncludeFormRequests,
                  enableSendForAppointmentsBookedByStaff:
                    !props.data.enableSendForAppointmentsBookedByStaff,
                });
              }}
            />
          }
          label='Send for appointments booked by a employee member'
        />
        <FormControlLabel
          sx={{
            marginTop: ' .5rem',
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              sx={{ mr: 2 }}
              size='medium'
              checked={props.data.enableIncludeFormRequests}
              onChange={() => {
                updateTextOptions({
                  enableIncludeFormRequests:
                    !props.data.enableIncludeFormRequests,
                  enableSendForAppointmentsBookedByStaff:
                    props.data.enableSendForAppointmentsBookedByStaff,
                });
              }}
            />
          }
          label='Include form requests'
        />

      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        mt={4}
      >
        {!customize ? (
          <Button
            sx={{
              borderRadius: (theme) => theme.spacing(1.5),
              backgroundColor: (theme: any) => theme.palette.background.paper,
              border: (theme: any) =>
                `1px solid ${theme.palette.grey[400]} !important`,
              color: 'black !important',
              p: 0.3,
              py: 0.5,
              pl: 2,
              pr: 2,
              fontSize: '16px !important',
            }}
            variant='outlined'
            size='small'
            startIcon={<EditSvg />}
            onClick={() => setCustomize(true)}
          >
            Customize
          </Button>
        ) : (
          <Box>&nbsp;</Box>
        )}
        <Body2
          fontSize={16}
          fontWeight={600}
          sx={{
            color: '#5546A0',
            borderBottom: '1px solid #5546A0',
          }}
          onClick={() => sendTexthandler({ type: 'text', open: true, field: 'appointmentBooked.sendForAllBookings' })}

        >
          Send a test
        </Body2>
      </Box>
      {!customize ? <Text textMessage={textMessage} /> : <Customization textMessage={textMessage} setTextMessage={setTextMessage} onClose={() => { props.onClose(); setCustomize(false) }} />}
    </Box>
  );


  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '660px', xs: '100%' },
              overflow: 'scroll',
            },
          }}
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {isLoading ?
            <Loading></Loading>
            :
            list()
          }
        </Drawer>
      </div>
    </>
  );
};
