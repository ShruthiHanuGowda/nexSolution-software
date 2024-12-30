import { Body2, InputText } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Box, Grid, Modal } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg } from '@flyksoft/icons/svg';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { emailPreviewApi, textPreviewApi } from 'apis/settings/messageSetting/Appointment Booked/AppointmentBookedApi';
import { useAtom } from 'jotai';
import { MuiTelInput } from 'mui-tel-input';
import React, { useState } from 'react';
import { sendText } from '../../AppointmentBooked';

interface MyComponentProps {
  open: boolean;
  onClick: () => void;
  onCancel: () => void;
  onClose: () => void;
  type: string
}

export const SendExampleEmailModal: React.FunctionComponent<MyComponentProps> = ({
  open,
  onClose,
  onClick,
  onCancel,
  type
}) => {
  const [sendTextDrawer, setSendTextDrawer] = useAtom(sendText);
  const [data, setData] = useState('')
  const [phoneNumber, setphoneNumber] = useState({
    prefix: '',
    number: ''
  })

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
              // border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              border: "none",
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
              Send Test  {type === 'email' ? ' Mail' : 'Message'}
            </Typography>
            <Typography
              mt={1}
              mb={2}
              id='transition-modal-description'
              sx={{ mt: 2, color: '#808080' }}
              fontSize={16}
              fontWeight={600}
            >
              Enter   {type === 'email' ? 'an Email Address' : 'a phone number'} below
            </Typography>
            <Grid sx={{ width: '100%' }}>
              <Body2 mb={2} fontWeight={500} fontSize={13}>

                {type === 'email' ? ' Email Address' : 'phone number'}
              </Body2>

              {type === 'email' ? <InputText placeholder={`  ${type === 'email' ? ' text@site.com' : ''}`} size='small' value={data} onChange={(e) => setData(e.target.value)} />
                :
                <MuiTelInput
                  defaultCountry='AE'
                  sx={{
                    '& .MuiButtonBase-root': {
                      border: 'none',
                      backgroundColor: 'inherit',
                      borderRadius: 0,
                      '&:hover': {
                        backgroundColor: 'transparent',
                      },
                    },
                  }}
                  size='small'
                  // label='phone Number'
                  value={phoneNumber.prefix + phoneNumber.number}
                  // name='phone'
                  // id='phone'
                  onChange={(value) => {
                    let parts = value.split(' ', 2);
                    let result;
                    if (parts.length > 1) {
                      let firstPart = parts[0];
                      let secondPart = value.substring(value.indexOf(' ') + 1).replace(/\s+/g, '').trim();
                      result = [firstPart, secondPart];
                    } else {
                      result = [value, ''];
                    }
                    setphoneNumber({ prefix: result[0], number: result[1] })
                  }

                  }
                  // onBlur={formikNewCustomer.handleBlur}
                  placeholder='Enter Phone Number'
                />}
            </Grid>
            <Grid
              mt={4}
              sx={{ width: '80%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Button

                sx={{ px: 6, mt: 1 }}
                variant='outlined'
                onClick={() => onClose()}
              >
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={async () => {
                  onClose();
                  if (type === 'email') {
                    try {
                      await emailPreviewApi({ field: sendTextDrawer.field, emails: data })
                    } catch (error) {

                    }
                  } else {
                    try {
                      await textPreviewApi({ field: sendTextDrawer.field, phone: { prefix: phoneNumber.prefix, number: phoneNumber.number } })
                    } catch (error) {

                    }
                  }
                }}
              >
                Test Message
              </Button>
            </Grid>
          </Box>
        </Fade>
      </Modal>
    </div>
  );
};
