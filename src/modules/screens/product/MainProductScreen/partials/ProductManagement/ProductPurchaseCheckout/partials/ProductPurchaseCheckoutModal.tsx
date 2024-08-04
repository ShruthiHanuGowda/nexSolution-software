import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import RadioGroup from '@mui/material/RadioGroup';
import React, { useState } from 'react';

import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  Box,
  FormControlLabel,
  Grid,
  Modal,
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { CloseSvg } from '@flyksoft/icons/svg';

interface MyComponentProps {
  open: boolean;
  onPrint: () => void;
  onPermission: () => void;
  onSendEmail: () => void;
  onClose: () => void;
  title: string;
  subtitle: string;
  permButtonText: string;
}
export const ProductPurchaseCheckoutModal: React.FunctionComponent<
  MyComponentProps
> = ({
  open,
  onPermission,
  onPrint,
  onSendEmail,
  onClose,
  title,
  subtitle,
  permButtonText = 'save',
}) => {
    const [purchaseOption, setPurchaseOption] = useState<string>('Send Email');
    function handleOptionChange(event: any) {
      setPurchaseOption((event.target as HTMLInputElement).value);
    }
    const handleSubmit = () => {
      if (purchaseOption === 'Print') {
        onClose();
        onPrint();
        return;
      } else if (purchaseOption === "Send Email") {
        onClose();
        onSendEmail();
        return;
      }
      onClose();
      onPermission();
    };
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
              <Grid container ml={40}>
                <RadioGroup
                  aria-labelledby='demo-controlled-radio-buttons-group'
                  name='controlled-radio-buttons-group'
                  value={purchaseOption}
                  onChange={handleOptionChange}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    '.MuiFormControlLabel-root': {
                      marginRight: 1,
                      marginLeft: -0.5,
                    },
                  }}
                >
                  <FormControlLabel
                    value={'Send Email'}
                    control={<Radio />}
                    label='Send Email'
                    onChange={handleOptionChange}
                  />

                  <FormControlLabel
                    value={'Print'}
                    control={<Radio />}
                    label='Print'
                    onChange={handleOptionChange}
                  />

                  <FormControlLabel
                    value={'No Thanks'}
                    control={<Radio />}
                    label='No Thanks'
                    onChange={handleOptionChange}
                  />
                </RadioGroup>
              </Grid>
              <Grid
                mt={2}
                container
                sx={{ width: 300, display: 'flex', flexDirection: 'row' }}
                justifyContent='space-around'
              >
                <Button
                  sx={{ px: 5, mr: 1 }}
                  variant='outlined'
                  onClick={() => onClose()}
                >
                  Cancel
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 6 }}
                  variant='contained'
                  onClick={() => handleSubmit()}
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
