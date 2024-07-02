import { Button } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import {
  useApplyInvoiceDailyDiscount,
  useApplyInvoiceDiscount,
  useApplyInvoiceMembershipDiscount,
  useApplyInvoicePackageDiscount,
} from 'apis/Invoice/invoiceApi';
import { useSetAtom } from 'jotai';

import { Box, Grid, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const ApplyItemtoServiceModal = ({
  service,
  open,
  onClose,
  invoiceId,
  serviceId,
  selectedItem,
  discountType,
  itemType,
}) => {
  const updatePackageInvoice = useApplyInvoicePackageDiscount(
    invoiceId,
    itemType,
    serviceId
  );
  const updateMembershipInvoice = useApplyInvoiceMembershipDiscount(
    invoiceId,
    itemType,
    serviceId
  );
  const updateDiscountInvoice = useApplyInvoiceDiscount(
    invoiceId,
    itemType,
    serviceId
  );
  const updateDaillyDiscountInvoice = useApplyInvoiceDailyDiscount(
    invoiceId,
    itemType,
    serviceId
  );

  const setAlert = useSetAtom(alertAtom);

  const handleApply = (itemId: string) => {
    if (discountType === 'package') {
      updatePackageInvoice.mutate(itemId, {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Price Updated!',
            severity: 'success',
          });
          onClose();
        },
      });
    } else if (discountType === 'discountCode') {
      updateDiscountInvoice.mutate(itemId, {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Price Updated!',
            severity: 'success',
          });
          onClose();
        },
      });
    } else if (discountType === 'dailyDeal') {
      updateDaillyDiscountInvoice.mutate(itemId, {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Price Updated!',
            severity: 'success',
          });
          onClose();
        },
      });
    } else {
      updateMembershipInvoice.mutate(itemId, {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Price Updated!',
            severity: 'success',
          });
          onClose();
        },
      });
    }
  };

  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
        onClose();
      }}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 600,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          }}
        >
          <Grid
            sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
            onClick={() => onClose()}
          >
            <CloseSvg
              style={{ width: '30px', height: '30px', cursor: 'pointer' }}
            />
          </Grid>
          <Typography
            mt={1}
            id='transition-modal-title'
            variant='h6'
            component='h2'
            fontSize={20}
            fontWeight={600}
          >
            Apply A{' '}
            {discountType === 'package'
              ? 'Package'
              : discountType === 'discountCode'
                ? 'Discount'
                : discountType === 'dailyDeal'
                  ? 'Daily deal'
                  : 'Membership'}{' '}
            {itemType === 'service' ? 'Service' : 'Product'}
          </Typography>
          {selectedItem?.map((item) => (
            <Box
              key={item?.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mt: 6,
                width: '100%',
                alignItems: 'center',
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gag: 1 }}>
                <Typography sx={{ fontSize: '16px', fontWeight: 500 }}>
                  {item?.itemName} (
                  {discountType === 'discountCode' ||
                  discountType === 'dailyDeal'
                    ? `${item?.discount}%`
                    : `Available: ${item?.visit} ${' '} Used: ${item?.initialVisit - item?.visit}`}
                  )
                </Typography>
                <Box sx={{ display: 'flex' }}>
                  <Typography
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                      mr: 1,
                      color: '#808080',
                    }}
                  >
                    {discountType === 'discountCode' ||
                    discountType === 'dailyDeal'
                      ? 'Discount amount:'
                      : 'part of:'}
                  </Typography>
                  <Typography sx={{ fontSize: '16px', fontWeight: 500 }}>
                    {discountType === 'discountCode' ||
                    discountType === 'dailyDeal'
                      ? item?.discountAmount
                      : item?.name}
                  </Typography>
                </Box>
              </Box>
              <Button
                mr={2}
                sx={{
                  mr: 1,
                  width: '120px',
                }}
                variant='outlined'
                onClick={() => {
                  handleApply(item?.id);
                }}
              >
                Apply
              </Button>
            </Box>
          ))}
        </Box>
      </Fade>
    </Modal>
  );
};
