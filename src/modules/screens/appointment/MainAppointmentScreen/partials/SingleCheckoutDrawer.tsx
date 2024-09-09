import { Typography } from '@mui/material';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

import CheckoutDetails from './CheckoutDrawer/CheckoutDetails';
import MoreCheckout from './CheckoutDrawer/MoreCheckout';
import ProductsCheckout from './CheckoutDrawer/ProductsCheckout';
import SingleCustomerCheckout from './CheckoutDrawer/SingleCustomerCheckout';
import SingleServicesCheckout from './CheckoutDrawer/SingleServicesCheckout';
import { paymentDrawerAtom } from './PaymentDrawer';

export const singleCheckoutDrawerAtom = atom('');

export const SingleCheckoutDrawer = () => {
  const { t } = useTranslation();
  const [singleCheckoutDrawer, setSingleCheckoutDrawer] = useAtom(
    singleCheckoutDrawerAtom
  );
  const setPaymentDrawer = useSetAtom(paymentDrawerAtom);
  // const { data: appointmentDetails } = useGetAppointmentDetails(checkoutDrawer);

  const { data: invoiceDetails } = useGetInvoiceDetail(singleCheckoutDrawer);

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
              setSingleCheckoutDrawer('');
            }}
          />
          <H5>{t('Direct Checkout')}</H5>
        </Box>
        <Divider />

        <SingleCustomerCheckout invoiceId={singleCheckoutDrawer} />
        <CheckoutDetails invoiceId={singleCheckoutDrawer} />
        <SingleServicesCheckout invoiceId={singleCheckoutDrawer} />
        <ProductsCheckout invoiceId={singleCheckoutDrawer} />
        <MoreCheckout invoiceId={singleCheckoutDrawer} />
      </Box>

      <Divider sx={{ mt: 3 }} />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography fontSize={14} fontWeight={600}>
            {t('Subtotal')}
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
              setPaymentDrawer(singleCheckoutDrawer);
              // setSingleCheckoutDrawer('');
            }}
            disabled={
              invoiceDetails?.services?.length === 0 &&
              invoiceDetails?.products?.length === 0 &&
              invoiceDetails?.memberships?.length === 0 &&
              invoiceDetails?.giftCertificates?.length === 0 &&
              invoiceDetails?.packages?.length === 0
            }
          >
            {t('Checkout')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
