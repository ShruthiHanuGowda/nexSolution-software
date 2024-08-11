import { TextField } from '@mui/material';
import { TimePicker } from '@mui/x-date-pickers';
import { useAddTimeblock } from 'apis/TimeBlock/timeBlockApi';
import {
  convertTimeToTimePicker,
  get24HourTimeFromISOString,
} from 'helpers/date';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useState } from 'react';

import {
  Body2,
  Box,
  Button,
  Divider,
  H5,
  InputText,
} from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { DateTime } from 'luxon';
import { appintmentTimeAtom, appointmentPreviewsAtom } from '../MainAppointmentScreen';

export const timeBlockDrawerAtom = atom('');
export const TimeBlockDrawer = () => {
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);
  const [timeBlockDrawer, setTimeBlockDrawer] = useAtom(timeBlockDrawerAtom);
  const selectedTime = get24HourTimeFromISOString(
    selectedAppintmentTime?.time?.startStr
  );
  const [appointmentPreview, setAppointmentPreview] = useAtom(appointmentPreviewsAtom);
  const initialTime = convertTimeToTimePicker(appointmentPreview?.[0]?.startAt?.split?.('T')?.[1]);

  const [startTime, setStartTime] = useState(initialTime);
  const [duration, setDuration] = useState(DateTime.fromISO(appointmentPreview?.[0]?.endAt).diff(DateTime.fromISO(appointmentPreview?.[0]?.startAt), ['minutes'])?.toObject()?.minutes ?? '');
  const [note, setNote] = useState('New Time Block');
  const addTimeBlock = useAddTimeblock();
  const setAlert = useSetAtom(alertAtom);
  const [loading, setLoading] = useState<boolean>(false);
  const handleAddTimeblock = () => {
    setLoading(true);
    addTimeBlock.mutate(
      {
        employee: timeBlockDrawer,
        start: DateTime.fromISO(startTime.toISOString()).toLocal().toUTC(0, { keepLocalTime: true }).toISO(),
        duration: Number(duration),
        reason: note,
      },
      {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Successfully added!',
            severity: 'success',
          });
          setTimeBlockDrawer('');
          setLoading(false);
        },
        onError(e: any) {
          setLoading(false);
          setAlert({
            open: true,
            message: e.message ?? 'Faild to add!',
            severity: 'error',
          });
        }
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
              setAppointmentPreview([]);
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
                  if (newValue) {
                    setStartTime(newValue);
                    const newStartAt = appointmentPreview?.[0]?.startAt?.split?.('T')?.[0] + 'T' + newValue.toISOString()?.split?.("T")?.[1];
                    setAppointmentPreview([
                      {
                        ...appointmentPreview[0],
                        startAt: newStartAt,
                        endAt: DateTime.fromISO(newStartAt).plus({ minutes: Number(duration) }).toISO() ?? appointmentPreview[0]?.endAt
                      }
                    ])
                  }
                }}
              />

            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Body2 sx={{ fontSize: '12px', color: '#808080' }}>for</Body2>
              <InputText
                type='number'
                inputProps={{ min: 0 }}
                value={duration}
                onChange={(e) => {
                  setDuration(e.target.value);
                  setAppointmentPreview([
                    {
                      ...appointmentPreview[0],
                      endAt: DateTime.fromISO(appointmentPreview?.[0]?.startAt).plus({ minutes: Number(e.target.value) }).toISO() ?? appointmentPreview[0]?.endAt
                    }
                  ])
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
              setAppointmentPreview([
                {
                  ...appointmentPreview[0],
                  serviceName: e.target.value,
                }
              ])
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
        <Button onClick={() => {
          setTimeBlockDrawer('');
          setAppointmentPreview([]);
        }} variant='outlined'>
          Cancel
        </Button>
        <Button
          loading={loading}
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
