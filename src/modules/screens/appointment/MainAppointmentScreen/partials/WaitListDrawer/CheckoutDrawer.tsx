import { IconButton, Menu, MenuItem, styled, TextField, Typography } from '@mui/material';
import { useGetAppointmentDetails } from 'apis/Appointment/AppointmentApi';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { ArrowLeft, EditSvg, MoreDotsSvg } from '@flyksoft/icons/svg';

import { AppContext } from '@flyksoft/app/App';
import { AddSaleNotesModal } from '../AddSaleNotesModal';
import { appointmentInfoDrawerAtom } from '../AppointmentInfoDrawer';
import CheckoutDetails from '../CheckoutDrawer/CheckoutDetails';
import CustomerCheckout from '../CheckoutDrawer/CustomerCheckout';
import MoreCheckout from '../CheckoutDrawer/MoreCheckout';
import ProductsCheckout from '../CheckoutDrawer/ProductsCheckout';
import ServicesCheckout from '../CheckoutDrawer/ServicesCheckout';
import { paymentAtom, paymentDrawerAtom } from '../PaymentDrawer';
import { SendPrintModal } from '../SendPrintModal';
import { SendReceiptModal } from '../SendReceiptModal';

export const checkoutDrawerAtom = atom('');
export const checkoutDrawerInvoiceAtom = atom('');
export const CheckoutDrawer = () => {
  const [checkoutDrawer, setCheckoutDrawer] = useAtom(checkoutDrawerAtom);
  const [checkoutDrawerInvoice, setCheckoutDrawerInvoice] = useAtom(checkoutDrawerInvoiceAtom);
  const [anchorEl, setAnchorEl] = useState(null);
  const setPaymentDrawer = useSetAtom(paymentDrawerAtom);
  const [openSaleNoteModal, setOpenSaleNoteModal] = useState(false);
  const [openSendReceiptModal, setSendReceiptModal] = useState(false);
  const [openPrintModal, setOpenPrintModal] = useState(false);
  const { data: appointmentDetails } = useGetAppointmentDetails(checkoutDrawer);
  const setAppointmentInfoDrawer = useSetAtom(appointmentInfoDrawerAtom);
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);
  const { t } = useTranslation();
  const { data: invoiceDetails } = useGetInvoiceDetail(appointmentDetails?.invoice!);

  // Track the original subtotal and the calculated subtotal

  const { originalSubtotal, setOriginalSubtotal, calculatedSubtotal, setCalculatedSubtotal }: any = useContext(AppContext);

  useEffect(() => {
    console.log('calculatedSubtotal updated:', calculatedSubtotal);
  }, [calculatedSubtotal]);

  useEffect(() => {
    if (invoiceDetails?.subTotal) {
      // Initialize original subtotal when invoice details are loaded
      setOriginalSubtotal(invoiceDetails.subTotal);
      setCalculatedSubtotal(invoiceDetails.subTotal);
    }
  }, [invoiceDetails]);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [discount, setDiscount] = useState('');

  const handleDiscountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.trim(); // Remove extra spaces

    // Check if the value ends with '%' symbol and remove it
    const isPercentage = value.endsWith('%');
    if (isPercentage) {
      value = value.slice(0, -1); // Remove '%' symbol
    }

    const numericValue = parseFloat(value); // Try to parse the numeric part

    if (value && !isNaN(numericValue)) {
      if (isPercentage) {
        // If it's a valid percentage value (between 0 and 100)
        const percentageValue = numericValue;
        if (percentageValue >= 0 && percentageValue <= 100) {
          // Calculate the discount as a percentage of the original subtotal
          const discountAmount = (originalSubtotal * percentageValue) / 100;
          setCalculatedSubtotal(originalSubtotal - discountAmount); // Apply percentage discount
        }
      } else {
        // Otherwise, treat it as a fixed discount amount
        if (numericValue >= 0) {
          setCalculatedSubtotal(originalSubtotal - numericValue); // Apply fixed discount
        }
      }
    } else {
      // If the input is invalid, reset the subtotal to the original amount
      setCalculatedSubtotal(originalSubtotal);
    }

    // Update the discount value in the state
    setDiscount(e.target.value);
    setPaymentInfo({
      ...paymentInfo,
      discount: e.target.value,
    });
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
              onKeyDown={(e) => {
                // Allow numbers, backspace, decimal point, and percentage symbol only
                const allowedKeys = ['Backspace', 'Tab', '.', '%', 'ArrowLeft', 'ArrowRight'];
                if (
                  !/[0-9]/.test(e.key) &&
                  !allowedKeys.includes(e.key)
                ) {
                  e.preventDefault(); // Prevent the input of invalid keys
                }
              }}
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
              {invoiceDetails?.currencyType} {Number(calculatedSubtotal).toFixed(2)}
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
