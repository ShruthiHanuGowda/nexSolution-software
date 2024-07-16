import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, FormControlLabel, Radio, RadioGroup } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import {
  useDeleteAppointment,
  useGetAppointmentDetails,
} from 'apis/Appointment/AppointmentApi';
import { useAtomValue, useSetAtom } from 'jotai';

import { Body1, Box, Grid, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { appointmentInfoDrawerAtom } from './AppointmentInfoDrawer';

export const CancelAppointmentModal = ({ open, onClose }) => {
  const { t } = useTranslation();
  const setAlert = useSetAtom(alertAtom);
  const [cancellationType, setCancellationType] = useState('normal');
  const setAppointmentInfoDrawer = useSetAtom(appointmentInfoDrawerAtom);
  const appointmentInfoDrawer = useAtomValue(appointmentInfoDrawerAtom);
  const { data: appointmentDetails } = useGetAppointmentDetails(
    appointmentInfoDrawer
  );
  const deleteAppointment = useDeleteAppointment(
    cancellationType,
    appointmentDetails?.repeating?.isActive,
    'only'
  );

  const handleRemove = () => {
    deleteAppointment.mutate(appointmentInfoDrawer, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Appointment successfully deleted!',
          severity: 'success',
        });
        onClose();
        setAppointmentInfoDrawer('');
      },
    });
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
            {t('Cancel/ void Appointment')}
          </Typography>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              pb: 3,
            }}
          >
            {t('Please select the cancellation type.')}
          </Body1>
          <RadioGroup
            aria-label='cancellation type'
            defaultValue='normal'
            name='radio-buttons-group'
            value={cancellationType}
            onChange={(event) => setCancellationType(event.target.value)}
          >
            <FormControlLabel
              value='cancel'
              control={<Radio />}
              label={t('Normal cancellation')}
            />
            <FormControlLabel
              value='late'
              control={<Radio />}
              label={t('Late cancellation')}
            />
            <FormControlLabel
              value='noShow'
              control={<Radio />}
              label={t('No show')}
            />
            <FormControlLabel
              value='delete'
              control={<Radio />}
              label={t('Just void it')}
            />
          </RadioGroup>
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
                {t('Cancel')}
              </Button>
              <Button
                ml={2}
                sx={{ width: '155px' }}
                variant='contained'
                onClick={() => handleRemove()}
              >
                {t('Apply')}
              </Button>
            </Grid>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};
