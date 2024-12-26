import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';
import { TextField, Typography } from '@mui/material';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import axios from 'axios';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { appointmentAtom } from '../MainAppointmentScreen';
import CheckoutDetails from './CheckoutDrawer/CheckoutDetails';
import MoreCheckout from './CheckoutDrawer/MoreCheckout';
import ProductsCheckout from './CheckoutDrawer/ProductsCheckout';
import SingleCustomerCheckout from './CheckoutDrawer/SingleCustomerCheckout';
import SingleServicesCheckout from './CheckoutDrawer/SingleServicesCheckout';
import { paymentDrawerAtom } from './PaymentDrawer';

export const singleCheckoutDrawerAtom = atom('');

export const SingleCheckoutDrawer = () => {
  const { t } = useTranslation();
  const [discount, setDiscount] = useState(0);
  const [singleCheckoutDrawer, setSingleCheckoutDrawer] = useAtom(
    singleCheckoutDrawerAtom
  );
  const setPaymentDrawer = useSetAtom(paymentDrawerAtom);
  // const { data: appointmentDetails } = useGetAppointmentDetails(checkoutDrawer);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { data: invoiceDetails, refetch } = useGetInvoiceDetail(singleCheckoutDrawer);
  const [isSaving, setIsSaving] = useState(false);
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const handleDiscountChange = (e) => {
    const value = e.target.value;

    // Allow only numbers, optional decimal, and optionally '%' symbol at the end
    if (!/^\d*\.?\d*%?$/.test(value)) {
      return; // Prevent any invalid characters
    }

    // Update state to show the user input (with or without '%')
    setDiscount(value);

    // If input is empty, set discountValue to 0
    if (value === '') {
      return; // Don't send anything to the API if it's empty
    }

    // Debounce the API call to avoid unnecessary requests
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Debounced API call
    timeoutRef.current = setTimeout(async () => {
      try {
        setIsSaving(true);

        // Send the discount value to the API (send exactly what the user entered)
        await axios.post(`${BASE_URL}/invoice/${invoiceDetails?.id}/addDiscount`, {
          discount: value, // Send the value exactly as entered (with or without '%')
        });

        // Optionally refetch invoice details
        await refetch();
      } catch (err) {
        console.error('Error submitting discount:', err);
      } finally {
        setIsSaving(false);
      }
    }, 500); // Debounced API call delay
  };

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

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ paddingLeft: "25px" }} fontSize={14} fontWeight={600}>
          {t('Discount')}
        </Typography>
        <TextField
          variant="outlined"
          value={discount}
          onChange={handleDiscountChange}
          fullWidth
          type="text"
          sx={{
            width: '35%',
            height: '30px', // Set a specific height for the TextField
            '& .MuiInputBase-root': {
              height: '30px', // Set height of the root element to match the TextField height
            },
            '& .MuiInputBase-input': {
              height: '30px', // Set height of the input field
            },
            paddingRight: "20px"
          }}
        />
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
              setAppointmentInfo({})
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
