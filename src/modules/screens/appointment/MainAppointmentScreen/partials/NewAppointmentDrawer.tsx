import { useState } from 'react';
import { TextField, Typography } from '@mui/material';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';
import { getSimpleDate } from 'helpers/date';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

import {
  appintmentTimeAtom,
  appointmentAtom,
  newAppintmentTimeAtom,
} from '../MainAppointmentScreen';

import SearchShowCustomerAppointment from './NewAppointmentDrawer/SearchShowCustomerAppointment';
import AddNewCustomer from './WaitListDrawer/NewEntryWaitlist/AddNewCustomer';
import { appointmentInfoDrawerAtom } from './AppointmentInfoDrawer';
import AppointmentServices from './AppointmentServices';
import { timeBlockDrawerAtom } from './TimeBlockDrawer';

type TimeBlockDrawerProps = {
  onClose: () => void;
  timeInfo: any;
};
export const NewAppointmentDrawer = (props: TimeBlockDrawerProps) => {
  const createAppointment = useCreateAppointment();
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const setTimeBlockDrawer = useSetAtom(timeBlockDrawerAtom);

  const [customer, setCustomer] = useState();
  const [note, setNote] = useState('');
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);
  const setAppointmentInfoDrawer = useSetAtom(appointmentInfoDrawerAtom);
  const setAppointmentModal = useSetAtom(newAppintmentTimeAtom);

  const handleBook = () => {
    createAppointment.mutate(
      {
        ...appointmentInfo,
        customer: appointmentInfo.customer.id,
        date: getSimpleDate(selectedAppintmentTime?.time?.startStr),
      },
      {
        onSuccess: (data) => {
          setAppointmentModal(false);
          setAppointmentInfoDrawer(data.id);
          setAppointmentInfo({});
        },
      }
    );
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
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CloseSvg
              sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
              onClick={() => {
                props.onClose();
              }}
            />
            <H5>New Appointment</H5>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography fontSize={14} fontWeight={400} color='#808080'>
              or
            </Typography>
            <Typography
              fontSize={14}
              fontWeight={500}
              sx={{ textDecoration: 'underline' }}
              onClick={() => {
                props.onClose();
                setTimeBlockDrawer(selectedAppintmentTime?.employee);
              }}
            >
              Create time block
            </Typography>
          </Box>
        </Box>
        <Divider />

        {showAddCustomer ? (
          <AddNewCustomer onClose={() => setShowAddCustomer(false)} />
        ) : (
          <SearchShowCustomerAppointment
            customer={customer}
            setCustomer={setCustomer}
            setShowAddCustomer={setShowAddCustomer}
          />
        )}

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
