import { useState } from 'react';
import { Typography } from '@mui/material';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import { atom, useAtom } from 'jotai';

import { Box, Divider, H5 } from '@flyksoft/design/components';
import { ArrowLeft } from '@flyksoft/icons/svg';

import CashDetail from './PaymentButtons/CashDetail';
import CreditCartDetail from './PaymentButtons/CreditCartDetail';
import GiftCardDetail from './PaymentButtons/GiftCardDetail';
import PaymentButtons from './PaymentButtons/PaymentButtons';
import SelfDetail from './PaymentButtons/SelfDetail';
import UserPointDetail from './PaymentButtons/UserPointDetail';

export const paymentDrawerAtom = atom('');
export const PaymentDrawer = () => {
  const [paymentDrawer, setPaymentDrawer] = useAtom(paymentDrawerAtom);
  const [userPoint, setUserPoint] = useState(false);
  const [creditCard, setCreditCard] = useState(false);
  const [giftCard, setGiftCard] = useState(false);
  const [cash, setCash] = useState(false);
  const [self, setSelf] = useState(false);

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
                {invoiceDetails?.subTotal}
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
                {invoiceDetails?.grandTotal}
              </Typography>
            </Box>
          </Box>
          <Divider />
          {userPoint ? (
            <UserPointDetail onCancel={() => setUserPoint(false)} />
          ) : creditCard ? (
            <CreditCartDetail onCancel={() => setCreditCard(false)} />
          ) : cash ? (
            <CashDetail onCancel={() => setCash(false)} />
          ) : giftCard ? (
            <GiftCardDetail onCancel={() => setGiftCard(false)} />
          ) : self ? (
            <SelfDetail onCancel={() => setSelf(false)} />
          ) : (
            <PaymentButtons
              onUserPointClick={() => setUserPoint(true)}
              onCreditClick={() => setCreditCard(true)}
              onCashClick={() => setCash(true)}
              onGiftClick={() => setGiftCard(true)}
              onSelfClick={() => setSelf(true)}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};
