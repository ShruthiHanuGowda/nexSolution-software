import { Button } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';
import { atom, useAtom, useAtomValue } from 'jotai';

import { Body1, Box, Grid, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';

import { appointmentAtom } from '../MainAppointmentScreen';

export const ExistAppointmentNotifyModalAtom = atom(false);
export const ExistAppointmentNotifyModal = ({ date }) => {
  const appointmentInfo = useAtomValue(appointmentAtom);

  const [openModal, setOpenModal] = useAtom(ExistAppointmentNotifyModalAtom);
  const createAppointment = useCreateAppointment();

  const handleBook = () => {
    createAppointment.mutate({
      ...appointmentInfo,
      customer: appointmentInfo.customer.id,
      date: date,
      bookAnyWay: true,
    });
  };

  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={openModal}
      onClose={() => {
        setOpenModal(false);
      }}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={openModal}>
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
            onClick={() => setOpenModal(false)}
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
            fontSize={24}
            fontWeight={600}
          >
            Appointment Time Unavailable
          </Typography>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              pb: 1,
              textAlign: 'center',
            }}
          >
            Selected time is not available due to The selected time is outside
            of our working hours or Another appointment has already been
            scheduled for this time slot.
          </Body1>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,

              width: '322px',
            }}
          >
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
                onClick={() => setOpenModal(false)}
              >
                Cancel
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important', width: '155px' }}
                variant='contained'
                onClick={() => {
                  setOpenModal(false);
                  handleBook();
                }}
              >
                Continue
              </Button>
            </Grid>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};
