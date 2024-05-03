import { useState } from 'react';
import { TextField } from '@mui/material';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';
import { useAtom } from 'jotai';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

import { appointmentAtom } from '../MainAppointmentScreen';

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
  console.log('appointmentInfo', appointmentInfo);
  const handleBook = () => {
    createAppointment.mutate({
      ...appointmentInfo,
      customer: appointmentInfo.customer.id,
      date: props?.timeInfo?.startStr,

      // customer: customer,
      // note: note,
      // date: props?.timeInfo?.startStr,
      // services: [
      //   {
      //     service: service,
      //     employee: '65cca4ffeb2348638dd596d0',
      //     // resource: 'string',
      //     duration: 30,
      //     price: 0,
      //     startAt: '12:00:00',
      //   },
      // ],

      // services: [
      //   {
      //     label: 'Fire Hair cut2',
      //     service: '65e9790cfb461df82e273793',
      //     employee: '65cc9f3beb2348638dd594d6',
      //     price: 130,
      //     duration: 45,
      //     startAt: '07:00',
      //   },
      // ],
      // customer: '65f28bda6d6111e8fe7d3d63',
      // note: 'fffff',
      // date: '2024-05-03T00:30:00+03:30',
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
