import { useState } from 'react';
import { Button, Grid, Typography } from '@mui/material';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import { atom, useAtom } from 'jotai';

import { Box, Divider, H5, InputText } from '@flyksoft/design/components';
import { ArrowLeft } from '@flyksoft/icons/svg';

import PaymentButtons from './PaymentButtons/PaymentButtons';

export const paymentDrawerAtom = atom('');
export const PaymentDrawer = () => {
  const [paymentDrawer, setPaymentDrawer] = useAtom(paymentDrawerAtom);
  const [userPoint, setUserPoint] = useState(false);

  const { data: invoiceDetails } = useGetInvoiceDetail(paymentDrawer);

  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 'calc(100vh - 120px)',
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ flex: 1 }}>
        <Box sx={{ display: 'flex', p: 3, alignItems: 'center' }}>
          <ArrowLeft
            sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
            onClick={() => {
              setPaymentDrawer('');
            }}
          />
          <H5>Payment</H5>
        </Box>
        <Divider />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
              p: 3,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Subtotal
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  Tip
                </Typography>
                <Typography
                  sx={{ fontSize: '14px', fontWeight: '500', color: '#C0C0C0' }}
                >
                  10%
                </Typography>
                <Typography
                  sx={{ fontSize: '14px', fontWeight: '500', color: '#C0C0C0' }}
                >
                  20%
                </Typography>
                <Typography
                  sx={{ fontSize: '14px', fontWeight: '500', color: '#C0C0C0' }}
                >
                  22%
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                Total
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
          </Box>
          <Divider />
          {userPoint ? (
            <Box
              sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  Your points
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  --
                </Typography>
              </Box>
              <Typography
                sx={{ fontSize: '14px', fontWeight: '500', color: '#808080' }}
              >
                You can get 5% discount for every 100 points.
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  Use point
                </Typography>
                <InputText
                  //   value={amountCharge}
                  //   onChange={(e) => setAmountCharge(e.target.value)}
                  sx={{
                    width: '108px',
                    '& .MuiInputBase-root': {
                      width: '108px',
                      height: '30px',
                    },
                    fontSize: '16px',
                    fontWeight: '500',
                  }}
                >
                  --
                </InputText>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  Discount
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  --
                </Typography>
              </Box>
              <Grid marginTop={2} container justifyContent='end' gap={2}>
                <Button mr={1} sx={{ width: 126 }} variant='outlined'>
                  Cancel
                </Button>
                <Button sx={{ width: 126 }} variant='contained' disabled={true}>
                  Pay
                </Button>
              </Grid>
            </Box>
          ) : (
            <PaymentButtons onUserPointClick={setUserPoint(true)} />
          )}
        </Box>
      </Box>
    </Box>
  );
};
