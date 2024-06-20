import { useState } from 'react';
import { Button, TextField } from '@mui/material';
import { TimePicker } from '@mui/x-date-pickers';
import { useAddTimeblock } from 'apis/TimeBlock/timeBlockApi';
import {
  convertTimeToTimePicker,
  get24HourTimeFromISOString,
} from 'helpers/date';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';

import {
  Body2,
  Box,
  Divider,
  H5,
  InputText,
} from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { appintmentTimeAtom } from '../MainAppointmentScreen';

export const timeBlockDrawerAtom = atom('');
export const TimeBlockDrawer = () => {
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);
  const [timeBlockDrawer, setTimeBlockDrawer] = useAtom(timeBlockDrawerAtom);
  const selectedTime = get24HourTimeFromISOString(
    selectedAppintmentTime?.time?.startStr
  );
  const initialTime = convertTimeToTimePicker(selectedTime);

  const [startTime, setStartTime] = useState(initialTime);
  const [duration, setDuration] = useState('');
  const [note, setNote] = useState('');
  const addTimeBlock = useAddTimeblock();
  const setAlert = useSetAtom(alertAtom);

  const handleAddTimeblock = () => {
    addTimeBlock.mutate(
      {
        employee: timeBlockDrawer,
        start: get24HourTimeFromISOString(startTime),
        duration: duration,
        reason: note,
      },
      {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Appointment successfully updated!',
            severity: 'success',
          });
          setTimeBlockDrawer('');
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
        <Box sx={{ display: 'flex', p: 3, alignItems: 'center' }}>
          <CloseSvg
            sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
            onClick={() => {
              setTimeBlockDrawer('');
            }}
          />
          <H5>New Time Block</H5>
        </Box>
        <Divider />
        <Box
          sx={{ display: 'flex', gap: 3, flexDirection: 'column', p: 3, mt: 2 }}
        >
          <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                at
              </Body2>
              <TimePicker
                sx={{
                  width: '125px',
                  '& .MuiInputBase-input': {
                    padding: '0px !important',
                  },
                  '& .MuiButtonBase-root': {
                    border: 'none !important',
                    boxShadow: 'unset',
                  },
                  '& .MuiSvgIcon-root': {
                    width: '20px',
                    height: '20px',
                  },
                  '& .MuiInputBase-root': {
                    border: 'none !important',
                  },
                }}
                value={startTime}
                onChange={(newValue) => {
                  setStartTime(newValue);
                }}
              />
              {/* <StyledFormControl variant='standard'>
              <Select
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: '400px',
                    },
                  },
                }}
                value={startTime}
                placeholder='Select time'
                onChange={(e) => {
                  setStartTime(e.target.value);
                  const selectedService = services.find(
                    (item) => item.service === service.service
                  );

                  selectedService.startAt = e.target.value;
                }}
              >
                {valueOptions.map((option, i) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </StyledFormControl> */}
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Body2 sx={{ fontSize: '12px', color: '#808080' }}>for</Body2>
              <InputText
                type='number'
                inputProps={{ min: 0 }}
                value={duration}
                onChange={(e) => {
                  setDuration(e.target.value);
                }}
                placeholder='Duration'
                sx={{
                  '& .MuiInputBase-root': {
                    border: 0,
                    borderBottom: '1px #949494 solid',
                    borderRadius: 0,
                  },
                  '& .MuiInputBase-root:hover': {
                    border: 0,
                    borderBottom: '1px black solid',
                  },
                  '& .MuiInputBase-input': {
                    textAlign: 'center',
                    padding: '0px !important',
                    border: 'unset',
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                  '& .MuiInputBase-root:focus-within': {
                    border: 0,
                    borderBottom: '1px black solid',
                  },
                }}
              />
            </Box>
          </Box>
          <TextField
            sx={{
              '& .MuiInputBase-input::placeholder': {
                fontSize: '14px',
                fontWeight: '500 !important',
              },
            }}
            size='small'
            variant='outlined'
            placeholder='Type reason'
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
            }}
          />
        </Box>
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
        <Button onClick={() => setTimeBlockDrawer('')} variant='outlined'>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={handleAddTimeblock}
        >
          Book
        </Button>
      </Box>
    </Box>
  );
};
