import { Avatar, Typography } from '@mui/material';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import { formatDateToMonth } from 'helpers/date';
import { atom, useAtom, useSetAtom } from 'jotai';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { ArrowLeft } from '@flyksoft/icons/svg';

import { paymentDrawerAtom } from './PaymentDrawer';

export const checkoutPreviewDrawerAtom = atom('');
export const CheckoutPreviewDrawer = () => {
  const [checkoutPreviewDrawer, setCheckoutPreviewDrawer] = useAtom(
    checkoutPreviewDrawerAtom
  );
  const setPaymentDrawer = useSetAtom(paymentDrawerAtom);

  const { data: invoiceDetails } = useGetInvoiceDetail(checkoutPreviewDrawer);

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
              setCheckoutPreviewDrawer('');
            }}
          />
          <H5>Checkout</H5>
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
              alignItems: 'center',
              width: '100%',
              p: 3,
            }}
          >
            <Avatar
              sx={{
                width: 66,
                height: 66,
                mr: 2,
              }}
              alt='customer'
            />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}
              >
                <Typography sx={{ fontSize: '16px', fontWeight: '600' }}>
                  {invoiceDetails?.customer?.firstName}{' '}
                  {invoiceDetails?.customer?.lastName}
                </Typography>
                <Typography
                  sx={{ fontSize: '12px', fontWeight: '500', color: '#808080' }}
                >
                  Customer since{' '}
                  {formatDateToMonth(invoiceDetails?.customer?.customerSince)}
                </Typography>
              </Box>
            </Box>
          </Box>
          <Divider />

          <Box
            sx={{
              p: 3,
              pt: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Services
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Products
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Balance
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Gift card/Packages
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Discount
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Vat
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Tip
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Amount Due
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Cash
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                Change due
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                --
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ mt: 3 }} />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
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
              setPaymentDrawer(checkoutPreviewDrawer);
              setCheckoutPreviewDrawer('');
            }}
          >
            Payment
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
