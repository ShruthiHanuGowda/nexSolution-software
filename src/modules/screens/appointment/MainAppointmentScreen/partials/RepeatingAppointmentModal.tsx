import { useState } from 'react';
import {
  Button,
  FormControlLabel,
  MenuItem,
  Select,
  styled,
  Switch,
  TextField,
} from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { DatePicker } from '@mui/x-date-pickers';
import { useAddRepeatingAppointment } from 'apis/Appointment/AppointmentApi';
import dayjs from 'dayjs';
import { useSetAtom } from 'jotai';

import { Body1, Box, Grid, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { appointmentInfoDrawerAtom } from './AppointmentInfoDrawer';

export const RepeatingAppointmentModal = ({
  open,
  onClose,
  appointmentInfo,
}) => {
  const [week, setWeek] = useState(1);
  const [endDate, setEndDate] = useState();
  const [isRepeating, setIsRepeating] = useState(false);
  const setAlert = useSetAtom(alertAtom);
  const setAppointmentInfoDrawer = useSetAtom(appointmentInfoDrawerAtom);

  const addRepeatingAppointment = useAddRepeatingAppointment(appointmentInfo);

  const handleApply = () => {
    addRepeatingAppointment.mutate(
      {
        lastDate: dayjs(endDate).format('YYYY-MM-DD'),
        period: week,
      },
      {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Repeating appointment Updated!',
            severity: 'success',
          });
          onClose();
          setAppointmentInfoDrawer('');
        },
      }
    );
  };

  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
        onClose();
      }}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 800,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            zIndex: '100',
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          }}
        >
          <Grid
            sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
            onClick={() => onClose()}
          >
            <CloseSvg
              style={{ width: '30px', height: '30px', cursor: 'pointer' }}
            />
          </Grid>
          <Typography
            mt={1}
            pb={2}
            id='transition-modal-title'
            variant='h6'
            component='h2'
            fontSize={20}
            fontWeight={600}
          >
            Repeating Appointment
          </Typography>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              pb: 3,
            }}
          >
            Specify the frequency for the repeating Appointment
          </Body1>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,

              width: '322px',
            }}
          >
            <FormControlLabel
              sx={{
                alignContent: 'center',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={isRepeating}
                  onChange={() => setIsRepeating(!isRepeating)}
                />
              }
              label='Repeating this time block'
            />
            {isRepeating && (
              <>
                <Box
                  sx={{
                    display: 'flex',
                    gap: 4,
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '16px',
                      fontWeight: 600,
                      mr: '33px',
                      width: '100%',
                    }}
                  >
                    Every
                  </Typography>

                  <Select
                    value={week}
                    onChange={(e) => setWeek(e.target.value)}
                    sx={{
                      '& .MuiSelect-select': {
                        width: '117px',
                        padding: '6px !important',
                      },
                    }}
                  >
                    {[...Array(10).keys()].map((value) => (
                      <MenuItem key={value + 1} value={value + 1}>
                        {value + 1}
                      </MenuItem>
                    ))}
                  </Select>
                  <Typography
                    sx={{
                      fontSize: '16px',
                      fontWeight: 600,
                      mr: 1,
                      width: '100%',
                      flexShrink: 0,
                    }}
                  >
                    Week (s)
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    gap: 4,
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '16px',
                      fontWeight: 600,
                      mr: 1,
                      width: '100%',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    End Date
                  </Typography>
                  <StyledDatePicker
                    sx={{
                      '& .MuiInputBase-root input': {
                        padding: '11px 14px',
                      },
                    }}
                    value={endDate}
                    onChange={(date) => {
                      setEndDate(date);
                    }}
                    renderInput={(params) => <TextField {...params} />}
                  />
                </Box>
              </>
            )}
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                mt: 3,
              }}
            >
              <Button
                mr={2}
                sx={{ mr: 1, width: '155px' }}
                variant='outlined'
                onClick={() => onClose()}
              >
                Cancel
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important', width: '155px' }}
                variant='contained'
                onClick={handleApply}
              >
                Save
              </Button>
            </Grid>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};

const StyledDatePicker = styled(DatePicker)({
  flexShrink: 0,
  width: '245px',
  '& .MuiInputBase-root input': {
    padding: '11px 14px',
  },
});
