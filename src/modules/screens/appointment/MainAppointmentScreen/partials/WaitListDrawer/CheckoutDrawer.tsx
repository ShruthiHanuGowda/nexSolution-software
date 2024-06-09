import { Typography } from '@mui/material';
import { useGetAppointmentDetails } from 'apis/Appointment/AppointmentApi';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import { atom, useAtom, useSetAtom } from 'jotai';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

import CheckoutDetails from '../CheckoutDrawer/CheckoutDetails';
import CustomerCheckout from '../CheckoutDrawer/CustomerCheckout';
import MoreCheckout from '../CheckoutDrawer/MoreCheckout';
import ProductsCheckout from '../CheckoutDrawer/ProductsCheckout';
import ServicesCheckout from '../CheckoutDrawer/ServicesCheckout';
import { paymentDrawerAtom } from '../PaymentDrawer';

export const checkoutDrawerAtom = atom('');

export const CheckoutDrawer = () => {
  const [checkoutDrawer, setCheckoutDrawer] = useAtom(checkoutDrawerAtom);
  // const setCheckoutPreviewDrawer = useSetAtom(checkoutPreviewDrawerAtom);
  const setPaymentDrawer = useSetAtom(paymentDrawerAtom);

  const { data: appointmentDetails } = useGetAppointmentDetails(checkoutDrawer);

  const { data: invoiceDetails } = useGetInvoiceDetail(
    appointmentDetails?.invoice
  );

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
          <CloseSvg
            sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
            onClick={() => {
              setCheckoutDrawer('');
            }}
          />
          <H5>Checkout</H5>
        </Box>
        <Divider />

        <CustomerCheckout invoiceId={appointmentDetails?.invoice} />
        <CheckoutDetails invoiceId={appointmentDetails?.invoice} />
        <ServicesCheckout invoiceId={appointmentDetails?.invoice} />
        <ProductsCheckout invoiceId={appointmentDetails?.invoice} />
        <MoreCheckout invoiceId={appointmentDetails?.invoice} />
      </Box>

      <Divider sx={{ mt: 3 }} />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          p: 3,
          position: 'sticky',
          bottom: 0,
          backgroundColor: 'white',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography fontSize={14} fontWeight={600}>
            Subtotal
          </Typography>
          <Typography fontSize={14} fontWeight={600}>
            {invoiceDetails?.currencyType} {invoiceDetails?.subTotal}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: 2,
            width: '100%',
            backgroundColor: 'white',
            position: 'sticky',
            bottom: 0,
          }}
        >
          <Button
            sx={{
              borderRadius: '10px !important',
              px: 4,
              width: '100%',
              height: '51px',
            }}
            variant='contained'
            onClick={() => {
              setPaymentDrawer(appointmentDetails?.invoice);
              setCheckoutDrawer('');
            }}
          >
            Checkout
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
