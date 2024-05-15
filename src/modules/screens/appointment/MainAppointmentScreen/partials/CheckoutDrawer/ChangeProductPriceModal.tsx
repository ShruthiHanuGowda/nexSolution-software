import { useState } from 'react';
import { Button } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import {
  useUpdateInvoicePriceItem,
  useUpdateInvoiceProductPriceItem,
} from 'apis/Invoice/invoiceApi';
import { useSetAtom } from 'jotai';

import {
  Box,
  Divider,
  Grid,
  InputText,
  Modal,
} from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const ChangeProductPriceModal = ({
  product,
  open,
  onClose,
  invoiceId,
  serviceId,
}) => {
  const [price, setPrice] = useState(product?.price);
  const [quantity, setQuantity] = useState(product?.quantity);

  //   const [discount, setDiscount] = useState(Number(product?.discount));
  const setAlert = useSetAtom(alertAtom);

  const updateQuantityProduct = useUpdateInvoiceProductPriceItem(
    invoiceId,
    'product',
    serviceId
  );

  const updatePriceProduct = useUpdateInvoicePriceItem(
    invoiceId,
    'product',
    serviceId
  );
  const handleApply = () => {
    updateQuantityProduct.mutate(
      {
        quantity: quantity,
      },
      {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Quantity and Price Updated!',
            severity: 'success',
          });
          onClose();
        },
      }
    );
    updatePriceProduct.mutate(
      {
        discount: 0,
        price: price,
      },
      {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Price Updated!',
            severity: 'success',
          });
          onClose();
        },
      }
    );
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
            Change Price
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              mt: 6,
              width: '322px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                gap: 4,
                alignItems: 'center',
              }}
            >
              <Typography
                sx={{ fontSize: '16px', fontWeight: 600, mr: 1, width: '100%' }}
              >
                Quantity
              </Typography>

              <InputText
                sx={{
                  '& .MuiInputBase-root': {
                    width: '159px',
                  },
                  '& .MuiInputBase-input': {
                    padding: '6px !important',
                  },
                }}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </Box>
            <Box
              sx={{
                display: 'flex',
                gap: 4,
                alignItems: 'center',
              }}
            >
              <Typography
                sx={{ fontSize: '16px', fontWeight: 600, mr: 1, width: '100%' }}
              >
                Price
              </Typography>

              <InputText
                sx={{
                  '& .MuiInputBase-root': {
                    width: '159px',
                  },
                  '& .MuiInputBase-input': {
                    padding: '6px !important',
                  },
                }}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </Box>
            {/* <Box
              sx={{
                display: 'flex',
                gap: 4,
                alignItems: 'center',
              }}
            >
              <Typography
                sx={{ fontSize: '16px', fontWeight: 600, mr: 1, width: '100%' }}
              >
                Discount
              </Typography>

              <InputText
                sx={{
                  '& .MuiInputBase-root': {
                    width: '159px',
                  },
                  '& .MuiInputBase-input': {
                    padding: '6px !important',
                  },
                }}
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
              />
            </Box> */}
            <Divider sx={{ my: 3 }} />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <Typography sx={{ fontSize: '16px', fontWeight: 600, mr: 1 }}>
                Final price
              </Typography>
              <Typography sx={{ fontSize: '16px', fontWeight: 600, mr: 1 }}>
                AED {product?.discountedPrice * quantity}
              </Typography>
            </Box>
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                mt: 3,
              }}
            >
              <Button
                mr={2}
                sx={{ mr: 1, width: '155px' }}
                variant='outlined'
                onClick={() => onClose()}
              >
                Cancel
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important', width: '155px' }}
                variant='contained'
                onClick={handleApply}
              >
                Apply
              </Button>
            </Grid>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};
