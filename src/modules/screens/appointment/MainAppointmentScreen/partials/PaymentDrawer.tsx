import { useEffect, useState } from 'react';
import { Typography } from '@mui/material';
import {
  useGetInvoiceDetail,
  useGetPayInformation,
  usePostInvoicePay,
} from 'apis/Invoice/invoiceApi';
import { atom, useAtom, useSetAtom } from 'jotai';

import { Box, Divider, H5 } from '@flyksoft/design/components';
import { ArrowLeft } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import CashDetail from './PaymentButtons/CashDetail';
import CreditCartDetail from './PaymentButtons/CreditCartDetail';
import GiftCardDetail from './PaymentButtons/GiftCardDetail';
import PaymentButtons from './PaymentButtons/PaymentButtons';
import SelfDetail from './PaymentButtons/SelfDetail';
import UserPointDetail from './PaymentButtons/UserPointDetail';
import { finalCheckoutAtom } from './FinalCheckoutDrawer';

export const initialPaymentInfo = {
  amountToCharge: '',
  creditCard: '',
  giftCard: '',
  cash: '',
  selfPayment: '',
  usedPoints: {
    points: 0,
    discount: 0,
  },
  paymentMethods: [],
  total: '',
};
export const paymentDrawerAtom = atom('');
export const paymentAtom = atom(initialPaymentInfo);
export const PaymentDrawer = () => {
  const [remainingBalance, setRemainingBalance] = useState('');
  const [paymentDrawer, setPaymentDrawer] = useAtom(paymentDrawerAtom);
  const [userPoint, setUserPoint] = useState(false);
  const [creditCard, setCreditCard] = useState(false);
  const [giftCard, setGiftCard] = useState(false);
  const [cash, setCash] = useState(false);
  const [self, setSelf] = useState(false);
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);
  const [finalCheckout, setFinalCheckout] = useAtom(finalCheckoutAtom);
  const setAlert = useSetAtom(alertAtom);

  const { data: invoicePay } = useGetPayInformation();
  const { data: invoiceDetails } = useGetInvoiceDetail(paymentDrawer);
  const updatePayInfo = usePostInvoicePay(paymentDrawer);
  const filterNonEmptyValues = (obj) => {
    const newObj = {};
    for (const key in obj) {
      if (obj[key] !== '') {
        newObj[key] = obj[key];
      }
    }
    return newObj;
  };
  const filteredPaymentInfo = filterNonEmptyValues(paymentInfo);

  console.log('filteredPaymentInfo', filteredPaymentInfo, paymentInfo);
  const handlePostInfo = () => {
    // Filter out non-empty values from paymentInfo
    const filteredPaymentInfo = filterNonEmptyValues(paymentInfo);
    updatePayInfo.mutate(filteredPaymentInfo, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Invoice successfully posted!',
          severity: 'success',
        });
        setFinalCheckout(paymentDrawer);
        setPaymentDrawer('');
        setPaymentInfo(initialPaymentInfo);
      },
    });
  };
  useEffect(() => {
    if (invoiceDetails) {
      setPaymentInfo({
        ...paymentInfo,
        total: invoiceDetails.grandTotal,
      });
    }
  }, [invoiceDetails]);

  useEffect(() => {
    if (paymentInfo.total) {
      setRemainingBalance(
        (
          Number(paymentInfo.total) -
          (Number(paymentInfo.cash) +
            Number(paymentInfo.creditCard) +
            Number(paymentInfo.giftCard))
        ).toString()
      );
    }
    if (paymentInfo.total && remainingBalance === '0') {
      handlePostInfo();
    }
  }, [paymentInfo, remainingBalance]);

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
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                justifyContent: 'space-between',
              }}
            >
              <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                Vat
              </Typography>
              <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                {invoiceDetails?.vatTotal}
              </Typography>
            </Box>
            {invoicePay?.tipButtons?.length > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                    Tip
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#C0C0C0',
                    }}
                  >
                    10%
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#C0C0C0',
                    }}
                  >
                    20%
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#C0C0C0',
                    }}
                  >
                    22%
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  --
                </Typography>
              </Box>
            )}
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
          {(paymentInfo.creditCard || paymentInfo.cash) && (
            <>
              <Box
                sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}
              >
                {paymentInfo.creditCard && (
                  <Box
                    sx={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                      Credit Card
                    </Typography>
                    <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                      {paymentInfo.creditCard}
                    </Typography>
                  </Box>
                )}
                {paymentInfo.cash && (
                  <Box
                    sx={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                      Cash
                    </Typography>
                    <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                      {paymentInfo.cash}
                    </Typography>
                  </Box>
                )}
                {remainingBalance && (
                  <Box
                    sx={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <Typography sx={{ fontSize: '16px', fontWeight: '600' }}>
                      Remaining Balance
                    </Typography>
                    <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                      {remainingBalance}
                    </Typography>
                  </Box>
                )}
              </Box>
              <Divider />
            </>
          )}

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
