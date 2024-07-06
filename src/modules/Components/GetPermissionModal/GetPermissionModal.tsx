import React from 'react';
import { useTranslation } from 'react-i18next';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';

import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Box, Grid, Modal } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg } from '@flyksoft/icons/svg';

interface MyComponentProps {
  open: boolean;
  onPermission: () => void;
  onCancelation: () => void;
  onClose: () => void;
  disabled?: boolean;
  title: string;
  subtitle: string;
  permButtonText: string;
}

export const GetPermissionModal: React.FunctionComponent<MyComponentProps> = ({
  open,
  onPermission,
  onCancelation,
  onClose,
  title,
  subtitle,
  disabled,
  permButtonText = 'save',
}) => {
  const { t } = useTranslation();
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
              position: 'absolute' as const,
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
              {title}
            </Typography>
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
                disabled={disabled}
                mr={1}
                sx={{ px: 5 }}
                variant='outlined'
                onClick={() => onCancelation()}
              >
                {t('Cancel')}
              </Button>
              <Button
                sx={{ px: 6 }}
                variant='contained'
                disabled={disabled}
                onClick={() => onPermission()}
              >
                {permButtonText}
              </Button>
            </Grid>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
};
