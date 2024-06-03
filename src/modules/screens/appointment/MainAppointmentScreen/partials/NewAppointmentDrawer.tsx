import { useState } from 'react';
import { styled, TextField, Typography } from '@mui/material';
import { DatePicker, TimePicker } from '@mui/x-date-pickers';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';
import {
  convertTimeToTimePicker,
  get24HourTimeFromISOString,
  getSimpleDate,
} from 'helpers/date';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';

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
// Derived atom to get the initial time from the selected appointment time
export const initialTimeAtom = atom((get) => {
  const selectedAppointmentTime = get(appintmentTimeAtom);
  if (selectedAppointmentTime) {
    const date1 = new Date(selectedAppointmentTime.time.start);
    const hours = date1.getHours().toString().padStart(2, '0');
    const minutes = date1.getMinutes().toString().padStart(2, '0');
    const time = `${hours}:${minutes}`;
    return convertTimeToTimePicker(time);
  }
  return null;
});

// Atom to hold the selected new appointment time, with the initial state set to the initial time
export const selectedNewAppointmentTimeAtom = atom((get) =>
  get(initialTimeAtom)
);
export const NewAppointmentDrawer = (props: TimeBlockDrawerProps) => {
  const createAppointment = useCreateAppointment();
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const setTimeBlockDrawer = useSetAtom(timeBlockDrawerAtom);
  const [date, setDate] = useState();
  const [customer, setCustomer] = useState();
  const [note, setNote] = useState('');
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);
  const date1 = new Date(selectedAppintmentTime?.time?.start);
  const hours = date1.getHours().toString().padStart(2, '0'); // get hours and pad with 0 if necessary
  const minutes = date1.getMinutes().toString().padStart(2, '0'); // get minutes and pad with 0 if necessary
  const time = `${hours}:${minutes}`;
  const initialTime = convertTimeToTimePicker(time);
  const [startTime, setStartTime] = useAtom(selectedNewAppointmentTimeAtom);
  const setAppointmentInfoDrawer = useSetAtom(appointmentInfoDrawerAtom);
  const setAppointmentModal = useSetAtom(newAppintmentTimeAtom);
  console.log('startTime', startTime, get24HourTimeFromISOString(startTime));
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
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              width: '187px',
              height: '48px',
              borderRight: '1px solid #E0E0E0',
              px: 3,
            }}
          >
            <Typography fontSize={14} fontWeight={400} color='#808080'>
              on
            </Typography>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
              }}
              value={date}
              onChange={(date) => {
                setDate(date);
              }}
              renderInput={(params) => <TextField {...params} />}
            />
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 3,
              width: '187px',
            }}
          >
            <Typography fontSize={14} fontWeight={400} color='#808080'>
              at
            </Typography>
            <TimePicker
              sx={{
                '& .MuiInputBase-input': {
                  padding: '0px !important',
                },
                '& .MuiButtonBase-root': {
                  border: 'none !important',
                  boxShadow: 'unset',
                },
                '& .MuiInputBase-root': {
                  border: 'none !important',
                  flexShrink: 0,
                  width: '130px',
                },
              }}
              value={startTime}
              onChange={(newValue) => {
                setStartTime(newValue);
              }}
            />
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

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root': {
    border: 0,
  },
  '& .MuiInputBase-root:hover': {
    border: 0,
  },
  '& .MuiInputBase-root input': {
    padding: '0 !important',
    width: '94px',
    flexShrink: 0,
  },
  '& .MuiButtonBase-root': {
    padding: '3px',
    border: 0,
    boxShadow: 'unset',
  },
  '& .MuiInputBase-root:focus-within': {
    border: 0,
  },
});
