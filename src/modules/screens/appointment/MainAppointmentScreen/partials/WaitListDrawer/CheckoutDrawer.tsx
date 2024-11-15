import { CircularProgress, IconButton, Menu, MenuItem, styled, TextField, Typography } from '@mui/material';
import { useGetAppointmentDetails } from 'apis/Appointment/AppointmentApi';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { ArrowLeft, EditSvg, MoreDotsSvg } from '@flyksoft/icons/svg';

import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';
import { AddSaleNotesModal } from '../AddSaleNotesModal';
import { appointmentInfoDrawerAtom } from '../AppointmentInfoDrawer';
import CheckoutDetails from '../CheckoutDrawer/CheckoutDetails';
import CustomerCheckout from '../CheckoutDrawer/CustomerCheckout';
import MoreCheckout from '../CheckoutDrawer/MoreCheckout';
import ProductsCheckout from '../CheckoutDrawer/ProductsCheckout';
import ServicesCheckout from '../CheckoutDrawer/ServicesCheckout';
import { paymentDrawerAtom } from '../PaymentDrawer';
import { SendPrintModal } from '../SendPrintModal';
import { SendReceiptModal } from '../SendReceiptModal';

export const checkoutDrawerAtom = atom('');
export const checkoutDrawerInvoiceAtom = atom('');
export const discountDrawerInvoiceAtom = atom(0);
export const CheckoutDrawer = () => {
  const [checkoutDrawer, setCheckoutDrawer] = useAtom(checkoutDrawerAtom);
  const [checkoutDrawerInvoice, setCheckoutDrawerInvoice] = useAtom(checkoutDrawerInvoiceAtom);
  const [discountDrawerInvoice, setDiscountDrawerInvoice] = useAtom(discountDrawerInvoiceAtom);
  const [anchorEl, setAnchorEl] = useState(null);
  const setPaymentDrawer = useSetAtom(paymentDrawerAtom);
  const [openSaleNoteModal, setOpenSaleNoteModal] = useState(false);
  const [openSendReceiptModal, setSendReceiptModal] = useState(false);
  const [openPrintModal, setOpenPrintModal] = useState(false);
  const { data: appointmentDetails } = useGetAppointmentDetails(checkoutDrawer);
  const [discount, setDiscount] = useState(0);
  const setAppointmentInfoDrawer = useSetAtom(
    appointmentInfoDrawerAtom
  );
  const { t } = useTranslation();
  const { data: invoiceDetails, refetch, isLoading } = useGetInvoiceDetail(
    appointmentDetails?.invoice!
  );

  console.log("invoiceDetails", invoiceDetails)

  const [isSaving, setIsSaving] = useState(false);
  const [subtotal, setSubtotal] = useState<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };


  useEffect(() => {
    setDiscount(invoiceDetails?.discountPercent)
  }, [])

  // Debounced API call for discount
  const handleDiscountChange = (e) => {
    const value = e.target.value;

    // Only allow valid numbers (you can add more validations here)
    if (!/^\d*\.?\d*$/.test(value)) {
      return; // Ignore invalid input (non-numeric characters)
    }

    // If input is empty, set discount to 0
    const discountValue = value === '' ? 0 : parseFloat(value);
    setDiscount(discountValue);
    // setDiscountDrawerInvoice(discountValue);
    // Clear the previous timeout (if any)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set a new timeout to trigger the API call after 500ms
    timeoutRef.current = setTimeout(async () => {
      try {
        setIsSaving(true);

        // Make the API call even when the discount is cleared (i.e., when discountValue is 0)
        if (discountValue === 0) {
          const response = await axios.post(`${BASE_URL}/invoice/${invoiceDetails?.id}/addDiscount`, {
            discount: 0, // Send 0 as the discount value
          });

          console.log('API Response:', response.data);
          await refetch(); // Optionally refetch invoice details
        } else if (value !== '') {
          // Only make an API call if the discount is a non-zero value
          const response = await axios.post(`${BASE_URL}/invoice/${invoiceDetails?.id}/addDiscount`, {
            discount: discountValue,
          });

          console.log('API Response:', response.data);
          await refetch(); // Optionally refetch invoice details
        }
      } catch (err) {
        console.error('Error submitting discount:', err);
      } finally {
        setIsSaving(false); // Reset the saving/loading state
      }
    }, 500); // Debounce delay of 500ms
  };

  return (
    <>
      <AddSaleNotesModal
        open={openSaleNoteModal}
        onClose={() => {
          setOpenSaleNoteModal(false);
          handleClose();
        }}
        invoiceId={appointmentDetails?.invoice}
        note={appointmentDetails?.note}
      />
      <SendReceiptModal
        open={openSendReceiptModal}
        onClose={() => {
          setSendReceiptModal(false);
          handleClose();
        }}
        invoiceId={appointmentDetails?.invoice}
      />
      <SendPrintModal
        open={openPrintModal}
        onClose={() => {
          setOpenPrintModal(false);
          handleClose();
        }}
        invoiceDetails={invoiceDetails}
      />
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
          <Box
            sx={{
              display: 'flex',
              p: 3,
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <ArrowLeft
                sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
                onClick={() => {
                  setCheckoutDrawer('');
                  setAppointmentInfoDrawer(appointmentDetails?.id);
                }}
              />
              <H5>{t('Checkout')}</H5>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton
                sx={{
                  '&.MuiButtonBase-root': {
                    border: 'unset',
                    boxShadow: 'unset',
                  },
                }}
                onClick={handleClick}
              >
                <MoreDotsSvg />
              </IconButton>
              <StyledMenu
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
                sx={{
                  '&.MuiPaper-root-MuiPopover-paper-MuiMenu-paper': {
                    backgroundColor: '#F7F7F9',
                  },
                }}
              >
                <MenuItem onClick={() => setOpenSaleNoteModal(true)}>
                  {t('Add Notes')}
                </MenuItem>
                <MenuItem onClick={() => setOpenPrintModal(true)}>
                  {t('Print Receipt(Preview)')}
                </MenuItem>
                <MenuItem onClick={() => setSendReceiptModal(true)}>
                  {t('Send Receipt(Preview)')}
                </MenuItem>
              </StyledMenu>
            </Box>
          </Box>
          <Divider />
          {invoiceDetails?.note && (
            <>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  p: 3,
                }}
              >
                <Typography fontSize={14} fontWeight={600}>
                  {t('Notes')}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <Typography fontSize={14} fontWeight={500}>
                    {invoiceDetails?.note}
                  </Typography>
                  <EditSvg
                    onClick={() => {
                      setOpenSaleNoteModal(true);
                    }}
                  />
                </Box>
              </Box>
              <Divider />
            </>
          )}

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
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography fontSize={14} fontWeight={600}>
              {t('Subtotal')}
            </Typography>
            <Typography fontSize={14} fontWeight={600}>
              {/* {invoiceDetails?.currencyType} {invoiceDetails?.subTotal} */}
              {isLoading ? (
                <CircularProgress size={20} />
              ) : (
                `${invoiceDetails?.currencyType} ${invoiceDetails?.subTotal}`
              )}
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
                setPaymentDrawer(appointmentDetails?.invoice!);
                setCheckoutDrawerInvoice(appointmentDetails?.id!);
                setCheckoutDrawer('');
              }}
            >
              {t('Checkout')}
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};

const StyledMenu = styled(Menu)`
  .MuiPaper-root {
    background-color: #f7f7f9;
  }
`;
