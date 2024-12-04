import { Body1, Box, Grid, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Button } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';

export const NewNotificationModal = ({ open, onClose, onConfirm }) => {
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
        onClose(true);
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
            outline: 'none',
            maxWidth: '450px'
          }}
        >
          <Grid
            sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
            onClick={() => onClose(true)}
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
            New Appointment
          </Typography>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              pb: 1,
              textAlign: 'center',
            }}
          >
            You have new Appointment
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

                sx={{ width: '155px' }}
                variant='contained'
                onClick={() => {
                  onConfirm();
                  onClose(false);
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

