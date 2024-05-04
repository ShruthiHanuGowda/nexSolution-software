import { useState } from 'react';
import { TextField } from '@mui/material';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';
import { getSimpleDate } from 'helpers/date';
import { useAtom, useAtomValue } from 'jotai';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

import { appintmentTimeAtom, appointmentAtom } from '../MainAppointmentScreen';

import SearchShowCustomerAppointment from './NewAppointmentDrawer/SearchShowCustomerAppointment';
import AppointmentServices from './AppointmentServices';

type TimeBlockDrawerProps = {
  onClose: () => void;
  timeInfo: any;
};
export const NewAppointmentDrawer = (props: TimeBlockDrawerProps) => {
  const createAppointment = useCreateAppointment();
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);

  const [customer, setCustomer] = useState();
  const [note, setNote] = useState('');
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);

  console.log(
    'appointmentInfoooooooooo',
    appointmentInfo,
    selectedAppintmentTime.startStr,
    getSimpleDate(selectedAppintmentTime?.startStr)
  );
  const handleBook = () => {
    createAppointment.mutate({
      ...appointmentInfo,
      customer: appointmentInfo.customer.id,
      date: getSimpleDate(selectedAppintmentTime?.startStr),

      // customer: '65f28bda6d6111e8fe7d3d63',
      // services: [
      //   {
      //     label: 'tetttt',
      //     service: '661c3720c2b0f8cf71e85c8f',
      //     employee: '65ccb3daeb2348638dd5985b',
      //     price: 10,
      //     duration: 15,
      //     startAt: '05:00',
      //   },
      // ],
      // date: '2024-05-04',
    });
  };
  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 'calc(100vh - 120px)',
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ flex: 1 }}>
        <Box sx={{ display: 'flex', p: 3, alignItems: 'center' }}>
          <CloseSvg
            sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
            onClick={() => {
              props.onClose();
            }}
          />
          <H5>New Appointment</H5>
        </Box>
        <Divider />

        <SearchShowCustomerAppointment
          customer={customer}
          setCustomer={setCustomer}
        />

        <AppointmentServices />

        <TextField
          sx={{
            mt: '40px',
            px: { lg: 3, xs: 4 },
            '& .MuiInputBase-input::placeholder': {
              fontSize: '14px',
              fontWeight: '500 !important',
            },
          }}
          size='small'
          variant='outlined'
          placeholder='Add an appointment note'
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            setAppointmentInfo((prevFilter) => ({
              ...prevFilter,
              note: e.target.value,
            }));
          }}
        />
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 2,
          py: 4,
          width: '100%',
          backgroundColor: 'white',
          position: 'sticky',
          bottom: 0,
        }}
      >
        <Button onClick={() => props.onClose()} variant='outlined'>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={handleBook}
        >
          Book
        </Button>
      </Box>
    </Box>
  );
};
