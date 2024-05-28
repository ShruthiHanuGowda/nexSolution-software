import { Avatar, Typography } from '@mui/material';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';
import { formatDateToMonth } from 'helpers/date';
import { atom, useAtom } from 'jotai';

import { Box, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';
import { PersonSvg } from '@flyksoft/icons/svg/common/PersonSvg';

export const finalCheckoutAtom = atom('');
export const FinalCheckoutDrawer = () => {
  const [finalCheckout, setFinalCheckout] = useAtom(finalCheckoutAtom);
  const { data: invoiceDetails } = useGetInvoiceDetail(finalCheckout);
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
              setFinalCheckout('');
            }}
          />
          <H5>Sale #{invoiceDetails?.invoiceNumber} (Closed)</H5>
        </Box>
        <Divider />
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            p: 3,
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              backgroundColor: '#D0E3DE',
              border: '1px solid #00674B',
            }}
          />
          <Typography fontSize={16} fontWeight={500}>
            Completed
          </Typography>
        </Box>
        <Divider />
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
              {invoiceDetails?.customer?.firstName ? (
                <Typography sx={{ fontSize: '16px', fontWeight: '600' }}>
                  {invoiceDetails?.customer?.firstName}{' '}
                  {invoiceDetails?.customer?.lastName}
                </Typography>
              ) : (
                <Typography sx={{ fontSize: '16px', fontWeight: '600' }}>
                  Walk in
                </Typography>
              )}
              {invoiceDetails?.customer?.customerSince && (
                <Typography
                  sx={{ fontSize: '12px', fontWeight: '500', color: '#808080' }}
                >
                  Customer since{' '}
                  {formatDateToMonth(invoiceDetails?.customer?.customerSince)}
                </Typography>
              )}
            </Box>
          </Box>
        </Box>
        <Divider />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
          {invoiceDetails?.services.map((item) => (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography fontSize={14} fontWeight={600}>
                  {item?.service?.name}
                </Typography>
                <Typography fontSize={12} fontWeight={500}>
                  {item?.discountedPrice}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Typography fontSize={12} fontWeight={400} color='#808080'>
                  with
                </Typography>
                <Typography fontSize={14} fontWeight={500}>
                  {item?.employee?.firstName} {item?.employee?.lastName}
                </Typography>
              </Box>
            </Box>
          ))}
          {invoiceDetails?.products.map((item) => (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography fontSize={14} fontWeight={600}>
                  {item?.product?.name}
                </Typography>
                <Typography fontSize={12} fontWeight={500}>
                  {item?.price}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Typography fontSize={12} fontWeight={400} color='#808080'>
                  sold by
                </Typography>
                <Typography fontSize={14} fontWeight={500}>
                  {item?.employee?.firstName} {item?.employee?.lastName}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography fontSize={16} fontWeight={500}>
              Subtotal
            </Typography>
            <Typography fontSize={16} fontWeight={500}>
              {invoiceDetails?.currencyType} {invoiceDetails?.subTotal}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography fontSize={16} fontWeight={500}>
              Vat
            </Typography>
            <Typography fontSize={16} fontWeight={500}>
              {invoiceDetails?.currencyType} {invoiceDetails?.vatTotal}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography fontSize={16} fontWeight={600}>
              Total
            </Typography>
            <Typography fontSize={16} fontWeight={600}>
              {invoiceDetails?.currencyType} {invoiceDetails?.grandTotal}
            </Typography>
          </Box>
        </Box>
        <Divider />
        {(invoiceDetails?.cash > 0 || invoiceDetails?.creditCard > 0) && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
            {invoiceDetails?.cash > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography fontSize={14} fontWeight={500}>
                  Cash
                </Typography>
                <Typography fontSize={16} fontWeight={500}>
                  {invoiceDetails?.currencyType} {invoiceDetails?.cash}
                </Typography>
              </Box>
            )}
            {invoiceDetails?.creditCard > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography fontSize={14} fontWeight={500}>
                  Credit Card
                </Typography>
                <Typography fontSize={16} fontWeight={500}>
                  {invoiceDetails?.currencyType} {invoiceDetails?.creditCard}
                </Typography>
              </Box>
            )}
          </Box>
        )}
      </Box>
      <Divider sx={{ mt: 3 }} />
      <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column', p: 3 }}>
        <Typography
          sx={{ fontSize: '14px', fontWeight: '500', color: '#808080' }}
        >
          Sale Details
        </Typography>

        <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
          <PersonSvg sx={{ width: '16px', height: '16px' }} />
          <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
            Created by {invoiceDetails?.addedBy?.firstName}{' '}
            {invoiceDetails?.addedBy?.lastName} on{' '}
            {formatDateToMonth(invoiceDetails?.addedBy?.createdAt)}
          </Typography>
        </Box>
        {invoiceDetails?.updatedBy?.updatedAt && (
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <PersonSvg sx={{ width: '16px', height: '16px' }} />
            <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
              Last Updated by {invoiceDetails?.updatedBy?.firstName}{' '}
              {invoiceDetails?.updatedBy?.lastName} on{' '}
              {formatDateToMonth(invoiceDetails?.updatedBy?.updatedAt)}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};
