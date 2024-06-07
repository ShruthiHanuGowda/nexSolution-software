import { Body2, InputText } from '@flyksoft/design';
import {
  Grid
} from '@flyksoft/design/components/importer';
import { FC, useEffect, useState } from 'react';

import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { Box, Button, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import Dialog from '@mui/material/Dialog/Dialog';
import { SendEmailGiftCards } from 'apis/settings/giftCards/getGiftCards';
import { useSetAtom } from 'jotai';

interface GiftCardSendEmailProps {
  GiftCardId: string;
  open: boolean;
  onClose: any;
}
export const GiftCardSendEmail: FC<GiftCardSendEmailProps> = ({
  GiftCardId,
  open,
  onClose,
}) => {
  const setAlert = useSetAtom(alertAtom);
  const [sendEmailAction, setSendEmailAction] = useState<{ id: string, email: string; note: string }>({ id: GiftCardId, email: '', note: '' })


  const sendEmailFunction = async () => {
    try {
      await SendEmailGiftCards(sendEmailAction)
      onClose()
      setAlert({
        open: true,
        message: `GiftCard send successfully!`,
        severity: 'success',
      });
    } catch (error) {
      setAlert({
        open: true,
        message: `Error in send email for GiftCard!`,
        severity: 'error',
      });
    }
  }

  useEffect(() => {
    console.log(sendEmailAction)
  }, [])

  return (
    <>

      <Dialog
        fullWidth
        open={open}
        onClose={onClose}
        aria-labelledby='responsive-dialog-title'
        PaperProps={{ borderRadius: '30px' }}

      >
        <Box
        >
          <DialogTitle id='responsive-dialog-title'
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              fontSize: '28px',
              textAlign: "center",
              marginTop: '64px',
              marginBottom: 1,
              px: '74px'
            }}
          >Send Gift Card</DialogTitle>
          <DialogContent
            sx={{

              px: '74px'
            }}>
            <DialogContentText
              sx={{
                color: (theme) => theme.palette.text.secondary,
                fontWeight: 600,
                fontSize: '16px',
                textAlign: "center",
                marginBottom: 2,
                px: '32px'
              }}
            >
              Please enter the email of the recipient and an
              optional gift message.
            </DialogContentText>
            <Grid>
              <Grid item lg={12} marginBottom={4}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Email
                </Body2>

                <InputText
                  name='code'
                  value={sendEmailAction.email}
                  onChange={(e) => setSendEmailAction({ ...sendEmailAction, email: e.target.value })}
                  size='small'
                  placeholder='Enter gift card number'
                />
              </Grid>

              <Grid item lg={12}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Gift Message
                </Body2>

                <InputText
                  name='code'
                  value={sendEmailAction.note}
                  onChange={(e) => setSendEmailAction({ ...sendEmailAction, note: e.target.value })}
                  size='small'
                  placeholder='Enter gift card number'
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions
            sx={{
              display: "flex",
              justifyContent: 'center',
              gap: '24px',
              mb: '64px'
            }}>
            <Button
              autoFocus
              onClick={onClose}
              variant="outlined"
              color='error'
              sx={{ borderRadius: "10px", px: '40px' }}
            >
              Cancel
            </Button>
            <Button
              onClick={sendEmailFunction}
              variant='contained'
              color='primary'
              sx={{ borderRadius: "10px", px: '40px' }}
            >
              Send
            </Button>

          </DialogActions>
        </Box>
      </Dialog >
    </>
  );
};

