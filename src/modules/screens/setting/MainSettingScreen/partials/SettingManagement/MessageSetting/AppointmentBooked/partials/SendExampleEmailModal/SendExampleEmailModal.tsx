import React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { Box, Modal, Grid } from '@flyksoft/design/components/importer';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg } from '@flyksoft/icons/svg';
import { InputText } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components';

interface MyComponentProps {
  open: boolean;
  onClick: () => void;
  onCancel: () => void;
  onClose: () => void;
}

export const SendExampleEmailModal: React.FunctionComponent<MyComponentProps> = ({
  open,
  onClose,
  onClick,
  onCancel,
}) => {
  return (
    <div>
      <Modal
        aria-labelledby='transition-modal-title'
        aria-describedby='transition-modal-description'
        open={open}
        onClose={() => onClose()}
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
              position: 'absolute' as 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 600,
              bgcolor: 'background.paper',
              boxShadow: 24,
              p: 4,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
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
              id='transition-modal-title'
              variant='h6'
              component='h2'
              fontSize={20}
              fontWeight={600}
            >
              Send example email
            </Typography>
            <Typography
              mt={1}
              mb={2}
              id='transition-modal-description'
              sx={{ mt: 2, color: '#808080' }}
              fontSize={16}
              fontWeight={600}
            >
              Enter an email address below
            </Typography>
            <Grid sx={{ width: '100%' }}>
              <Body2 mb={2} fontWeight={500} fontSize={13}>
                Email Address
              </Body2>
              <InputText placeholder='test@gmail.com' size='small' />
            </Grid>
            <Grid
              mt={4}
              sx={{ width: '80%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Button
                mr={1}
                sx={{ px: 6 }}
                variant='outlined'
                onClick={() => onCancelation()}
              >
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => onPermission()}
              >
                Send example
              </Button>
            </Grid>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
};
