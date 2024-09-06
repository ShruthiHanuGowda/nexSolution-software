import { styled, TextField, Typography } from '@mui/material';
import { DatePicker, TimePicker } from '@mui/x-date-pickers';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';
import dayjs from 'dayjs';
import {
  convertTimeToTimePicker,
  convertToDateString,
  get24HourTimeFromISOString,
} from 'helpers/date';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { useEmployeeWorkingHoursSelection } from '@flyksoft/hooks/useIsInWorkingHours';
import { CloseSvg, OutlineWarningSvg } from '@flyksoft/icons/svg';

import {
  appintmentTimeAtom,
  appointmentAtom,
  appointmentPreviewsAtom,
  IAppointmentPreview,
} from '../MainAppointmentScreen';

import { DateTime } from 'luxon';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';
import AppointmentServices from './AppointmentServices';
import ComboServices from './ComboServices';
import { ExistAppointmentNotifyModal } from './ExistAppointmentNotifyModal';
import SearchShowCustomerAppointment from './NewAppointmentDrawer/SearchShowCustomerAppointment';
import { timeBlockDrawerAtom } from './TimeBlockDrawer';
import AddNewCustomer from './WaitListDrawer/NewEntryWaitlist/AddNewCustomer';

type TimeBlockDrawerProps = {
  onClose: () => void;
  appointments: any;
};

export const NewAppointmentDrawer = (props: TimeBlockDrawerProps) => {
  const createAppointment = useCreateAppointment();
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const setTimeBlockDrawer = useSetAtom(timeBlockDrawerAtom);
  const setError = useSetAtom(globalErrorAtom);
  const setSuccess = useSetAtom(globalSuccessAtom);
  const [appointmentPreview, setAppointmentPreview] = useAtom(
    appointmentPreviewsAtom
  );
  const [customer, setCustomer] = useState();
  const [note, setNote] = useState('');
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);
  const [date, setDate] = useState(dayjs(selectedAppintmentTime?.time?.start));
  const date1 = new Date(selectedAppintmentTime?.time?.start);
  const hours = date1.getHours().toString().padStart(2, '0'); // get hours and pad with 0 if necessary
  const minutes = date1.getMinutes().toString().padStart(2, '0'); // get minutes and pad with 0 if necessary
  const time = `${hours}:${minutes}`;
  const initialTime = convertTimeToTimePicker(time);
  const [startTime, setStartTime] = useState(initialTime);
  const [loading, setLoading] = useState<boolean>(false);
  const handleBook = () => {
    setLoading(true);
    createAppointment.mutate(
      {
        ...appointmentInfo,
        customer: appointmentInfo?.customer?.id,
        date: convertToDateString(date.toISOString()),
      },
      {
        onSuccess() {
          setLoading(false);
          setSuccess('Successfully added');
        },
        onError(e: any) {
          setLoading(false);
          if (isNaN(Number(e.message))) {
            setError(e.message);
          }
        },
      }
    );
  };
  const isInWorkingHours = useEmployeeWorkingHoursSelection(
    convertToDateString(date.toISOString()),
    get24HourTimeFromISOString(startTime),
    props?.appointments,
    selectedAppintmentTime?.employee
  );
  useEffect(() => {
    const date1 = new Date(selectedAppintmentTime?.time?.start);
    const hours = date1.getHours().toString().padStart(2, '0'); // get hours and pad with 0 if necessary
    const minutes = date1.getMinutes().toString().padStart(2, '0'); // get minutes and pad with 0 if necessary
    const time = `${hours}:${minutes}`;
    const initialTime = convertTimeToTimePicker(time);
    setStartTime(initialTime);
  }, [selectedAppintmentTime]);
  return (
    <>
      <ExistAppointmentNotifyModal
        date={convertToDateString(date.toISOString())}
      />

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
                  setAppointmentInfo({});
                  props.onClose();
                  setAppointmentPreview([]);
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
                  setAppointmentPreview([
                    {
                      startAt: appointmentPreview?.[0]?.startAt,
                      endAt: appointmentPreview?.[0]?.endAt,
                      serviceName: 'New Time Block',
                      employeeId: selectedAppintmentTime?.employee,
                      isBlock: true,
                    },
                  ]);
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
                  '& .MuiSvgIcon-root': {
                    width: '20px',
                    height: '20px',
                  },
                }}
                value={date}
                onChange={(date: any) => {
                  setDate(date);
                  setAppointmentPreview(
                    appointmentPreview.map((preview) => {
                      const newDate = DateTime.fromISO(
                        date.toISOString().split('T')[0] +
                        'T' +
                        preview.startAt.split('T')[1]
                      );
                      preview.startAt = newDate.toISODate() + 'T' + preview.startAt.split('T')[1];
                      preview.endAt = newDate.toISODate() + 'T' + preview.endAt.split('T')[1];
                      return preview;
                    })
                  );
                }}
                format="YYYY/DD/MM"
                slots={{ textField: (params) => <TextField {...params} /> }}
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
                  '& .MuiSvgIcon-root': {
                    width: '20px',
                    height: '20px',
                  },
                  '& .MuiInputBase-root': {
                    border: 'none !important',
                    flexShrink: 0,
                    width: '130px',
                  },
                }}
                value={startTime}
                onChange={(newValue) => {
                  if (newValue) {
                    setStartTime(newValue);
                  }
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
              onChange={(val: any) =>
                setAppointmentPreview(
                  appointmentPreview.map((preview) => {
                    preview.customerName = val?.label;
                    preview.customerImage = val?.image;
                    return preview;
                  })
                )
              }
            />
          )}

          <AppointmentServices
            startTime={startTime}
            onChange={(services) => {
              let newPreviews: IAppointmentPreview[] = [];
              console.log(services);

              for (const service of services) {
                let appointmentDate =
                  DateTime.fromISO(service.startAt).toISODate() ??
                  DateTime.now().toISODate();
                let startAt = DateTime.fromISO(
                  appointmentDate + 'T' + service.startAt
                ).toISO()!;
                newPreviews.push({
                  serviceId: service.service,
                  customerImage: appointmentPreview?.[0]?.customerImage,
                  customerName: appointmentPreview?.[0]?.customerName,
                  startAt: startAt,
                  endAt:
                    DateTime.fromISO(startAt)
                      .plus({ minutes: service.duration ?? 30 })
                      .toISO() ?? startAt,
                  serviceName: service.label,
                  employeeId:
                    service.employee ?? appointmentPreview?.[0]?.employeeId,
                });
              }
              setAppointmentPreview(newPreviews);
            }}
          />
          <ComboServices startTime={startTime} />
          <TextField
            sx={{
              // mt: '40px',
              mt: 2,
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
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 2,
            py: 4,
            width: '100%',
            backgroundColor: 'white',
            position: 'sticky',
            bottom: 0,
            p: 3,
          }}
        >
          {!isInWorkingHours && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <OutlineWarningSvg />
              <Typography
                fontSize={15}
                fontWeight={500}
                sx={{ color: '#D50000' }}
                onClick={() => {
                  props.onClose();
                  setAppointmentPreview([]);
                  setTimeBlockDrawer(selectedAppintmentTime?.employee);
                }}
              >
                Appointment is outside working hours.
              </Typography>
            </Box>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button
              onClick={() => {
                setAppointmentInfo({});
                props.onClose();
                setAppointmentPreview([]);
              }}
              variant='outlined'
            >
              Cancel
            </Button>
            <Button
              loading={loading}
              sx={{ px: 4 }}
              variant='contained'
              onClick={handleBook}
            >
              Book
            </Button>
          </Box>
        </Box>
      </Box>
    </>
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
