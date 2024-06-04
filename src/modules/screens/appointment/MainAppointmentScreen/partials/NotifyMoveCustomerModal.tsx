import { Button } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { useUpdateAppointmentPosition } from 'apis/Appointment/AppointmentApi';
import { useSetAtom } from 'jotai';

import { Box, Grid, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const NotifyMoveCustomerModal = ({ openMoveModal, onClose }) => {
  const setAlert = useSetAtom(alertAtom);
  const updateAppointmentPosition = useUpdateAppointmentPosition();
  const handleMove = () => {
    updateAppointmentPosition.mutate(
      {
        appointmentId: openMoveModal.appointmentId,
        newPositionInfo: {
          employee: openMoveModal.employeeId,
          date: openMoveModal?.date,
          startAt: openMoveModal.startAt,
        },
      },
      {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Appointment Updated!',
            severity: 'success',
          });
        },
      }
    );
  };
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={openMoveModal.open}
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
      <Fade in={openMoveModal.open}>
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
            fontSize={28}
            fontWeight={600}
          >
            Notify Customer
          </Typography>
          <Typography
            fontSize={16}
            fontWeight={600}
            sx={{
              color: (theme) => theme.palette.text.secondary,
              pb: 3,
            }}
          >
            Do you want to notify the customer through SMS, Email or Push
            Notification
          </Typography>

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
                onClick={() => onClose()}
              >
                Undo Move
              </Button>
              <Button
                mr={2}
                sx={{ mr: 1, width: '155px' }}
                variant='outlined'
                onClick={() => {
                  handleMove();
                  onClose();
                }}
              >
                Don’t Notify
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important', width: '155px' }}
                variant='contained'
                onClick={() => {
                  handleMove();
                  onClose();
                }}
              >
                Notify customer
              </Button>
            </Grid>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};
