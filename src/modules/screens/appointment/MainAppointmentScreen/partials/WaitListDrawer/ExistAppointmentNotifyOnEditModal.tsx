
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { useUpdateAppointment } from 'apis/Appointment/AppointmentApi';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

import { Body1, Box, Button, Grid, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';

import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useState } from 'react';
import { appointmentEditDrawerAtom, appointmentEditInfoAtom } from '../AppointmentEditDrawer';

export const ExistAppointmentNotifyEditModalAtom = atom(false);
export const ExistAppointmentNotifyOnEditModal = ({ date, customer }) => {
  const { t } = useTranslation();
  const appointmentEditInfo = useAtomValue(appointmentEditInfoAtom);
  const [openModal, setOpenModal] = useAtom(
    ExistAppointmentNotifyEditModalAtom
  );
  const [appointmentEditDrawer, setAppointmentEditDrawer] = useAtom(
    appointmentEditDrawerAtom
  );
  const [loading, setLoading] = useState<boolean>(false);
  const setAlert = useSetAtom(alertAtom);
  const updateAppointment = useUpdateAppointment();

  const handleBook = () => {
    setLoading(true);
    updateAppointment.mutate({
      ...appointmentEditInfo,
      customer: customer,
      date: date,
      bookAnyWay: true,
    }, {

      onSuccess: () => {
        setLoading(false);
        setOpenModal(false);
        setAlert({
          open: true,
          message: 'Appointment successfully updated!',
          severity: 'success',
        });
        setAppointmentEditDrawer('');
      },
      onError(e) {
        setLoading(false);
        setAlert({
          open: true,
          message: e.message,
          severity: 'error',
        });
      }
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
            {t('Appointment Time Unavailable')}
          </Typography>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              pb: 1,
              textAlign: 'center',
            }}
          >
            {t(
              'Selected time is not available due to The selected time is outside of our working hours or Another appointment has already been scheduled for this time slot.'
            )}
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
                sx={{ mr: 1, width: '155px' }}
                variant='outlined'
                onClick={() => setOpenModal(false)}
              >
                {t('Cancel')}
              </Button>
              <Button
                loading={loading}
                sx={{ width: '155px' }}
                variant='contained'
                onClick={() => {

                  handleBook();
                }}
              >
                {t('Continue')}
              </Button>
            </Grid>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};
