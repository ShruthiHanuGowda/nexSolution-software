import React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { Box, Modal, Grid } from '@flyksoft/design/components/importer';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';

interface MyComponentProps {
  open: boolean;
  onPermission: () => void;
  onCancelation: () => void;
  onClose: () => void;
  title: string;
  subtitle: string;
}

export const CreditCardModal: React.FC<MyComponentProps> = ({
  open,
  onPermission,
  onCancelation,
  onClose,
  title,
  subtitle,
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
              onClick={() => console.log()}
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
              {title}
            </Typography>
            <Grid
              container
              mt={2}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: `1px solid #5546A0`,
                bgcolor: '#E0DDEE',
                p: 3,
              }}
            >
              <Grid item mb={2}>
                <Body2 fontWeight={600} fontSize={16}>
                  Martin Peter
                </Body2>
              </Grid>
              <Grid
                item
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexDirection: 'row',
                }}
              >
                <Body2>2865 9219 7630 7032</Body2>
                <Body2>8/10/2024</Body2>
                <Body2>0123</Body2>
              </Grid>
            </Grid>
            <Typography
              mt={1}
              mb={2}
              id='transition-modal-description'
              sx={{ mt: 2, color: '#808080' }}
              fontSize={16}
              fontWeight={600}
            >
              {subtitle}
            </Typography>
            <Grid
              mt={2}
              container
              sx={{ width: 300 }}
              justifyContent='space-around'
            >
              <Button
                mr={1}
                sx={{ px: 5 }}
                variant='outlined'
                onClick={() => onClose()}
              >
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 6 }}
                variant='contained'
                onClick={() => console.log('how ar u')}
              >
                Add
              </Button>
            </Grid>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
};
