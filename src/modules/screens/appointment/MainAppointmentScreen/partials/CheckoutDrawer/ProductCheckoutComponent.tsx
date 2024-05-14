import { useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import {
  Box,
  Collapse,
  Divider,
  List,
  ListItemButton,
  Typography,
} from '@mui/material';
import { useDeleteInvoiceItem } from 'apis/Invoice/invoiceApi';
import { useSetAtom } from 'jotai';

import { Body2, InputText } from '@flyksoft/design/components';
import { ArrowRight, TrashSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const ProductCheckoutComponent = ({ product, invoiceId }) => {
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(product.price);
  const [showPrice, setShowPrice] = useState(false);
  const [open, setOpen] = useState(false);
  const setAlert = useSetAtom(alertAtom);

  const deleteInvoiceProduct = useDeleteInvoiceItem(invoiceId, 'product');

  const handleDelete = () => {
    deleteInvoiceProduct.mutate(product?.id, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Product successfully deleted!',
          severity: 'success',
        });
      },
    });
  };

  const handlePriceChange = (e) => {
    const newPrice = Number(e.target.value);

    setPrice(newPrice);
  };

  const handleQuantityChange = (e) => {
    const newQuantity = Number(e.target.value);

    setQuantity(newQuantity);
    const newPrice = Number(price) * newQuantity;
    console.log('newPrice', price, newQuantity, newPrice);
  };

  const handleClick = () => {
    setOpen(!open);
  };
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
      <List
        sx={{
          pl: 3,
          width: '100%',
          maxWidth: 360,
          bgcolor: 'background.paper',
          '& .MuiButtonBase-root': {
            paddingLeft: 0,
            paddingBottom: 0,
          },
          '&. MuiList-root': {
            paddingBottom: 0,
          },
        }}
        component='nav'
        aria-labelledby='nested-list-subheader'
      >
        <ListItemButton onClick={handleClick}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              alignItems: 'center',
            }}
          >
            <Box sx={{ display: 'flex' }}>
              {open ? <ExpandLess /> : <ArrowRight />}
              <Body2
                sx={{ fontSize: '14px', fontWeight: '600', ml: 2, mt: '2px' }}
              >
                {product?.product?.name}
              </Body2>
            </Box>
            {open ? (
              <TrashSvg fill='#808080' onClick={() => handleDelete()} />
            ) : (
              <Typography fontSize={14} fontWeight={500} color='#101010'>
                AED {product.price}
              </Typography>
            )}
          </Box>
        </ListItemButton>
        <Collapse in={open} timeout='auto' unmountOnExit>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 2,
              pl: 5,
            }}
          >
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                  Quantity
                </Body2>
                <InputText
                  sx={{
                    '& .MuiInputBase-input': {
                      width: '25px',
                      padding: '6px !important',
                    },
                  }}
                  value={quantity}
                  onChange={handleQuantityChange}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                  Price
                </Body2>
                {!showPrice ? (
                  <Typography
                    fontSize={14}
                    fontWeight={500}
                    color='#101010'
                    sx={{ display: 'flex', gap: 1 }}
                  >
                    {/* <Typography fontSize={12}>AED</Typography> */}
                    {price}
                  </Typography>
                ) : (
                  <InputText
                    sx={{
                      '& .MuiInputBase-input': {
                        width: '25px',
                        padding: '6px !important',
                      },
                    }}
                    value={price}
                    onChange={handlePriceChange}
                  />
                )}
              </Box>
            </Box>
            <Box onClick={() => setShowPrice(!showPrice)}>
              <Typography fontSize={12} fontWeight={500} color='#5546A0'>
                Change price
              </Typography>
            </Box>
          </Box>
        </Collapse>
      </List>
      <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center', pl: 8 }}>
        <Body2 sx={{ fontSize: '12px', color: '#808080' }}>sold by</Body2>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          {product?.employee?.firstName} {product?.employee?.lastName}
        </Typography>
      </Box>
      <Divider />
    </Box>
  );
};
export default ProductCheckoutComponent;
