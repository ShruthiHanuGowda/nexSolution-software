import { useState } from 'react';
import { Autocomplete, ListSubheader, Paper, Typography } from '@mui/material';
import {
  useAddInvoiceProduct,
  useGetInvoiceDetail,
} from 'apis/Invoice/invoiceApi';
import { useGetProducts } from 'apis/Product/ProductApi';
import { useAtom, useSetAtom } from 'jotai';

import { Body2, Box, InputText } from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { appointmentEditCheckoutAtom } from '../WaitListDrawer/CheckoutDrawer';

import ProductCheckoutComponent from './ProductCheckoutComponent';

const ProductsCheckout = ({ invoiceId }) => {
  const [productQuery, setProductQuery] = useState('');
  const setAlert = useSetAtom(alertAtom);

  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [appointmentEditCheckout, setAppointmentEditCheckout] = useAtom(
    appointmentEditCheckoutAtom
  );
  const { data: searchProducts, isLoading } = useGetProducts(
    '',
    '',
    'category',
    productQuery
  );
  const { data: invoiceDetails } = useGetInvoiceDetail(invoiceId);

  const addInvoiceProduct = useAddInvoiceProduct(invoiceId);

  const productList =
    searchProducts?.results?.map((item) => ({
      category: item.category,
      label: item.name,
      id: item.id,
      price: item.price,
      brand: item.brand,
    })) || [];

  const handleAddProduct = (productId) => {
    addInvoiceProduct.mutate(productId, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Product successfully added!',
          severity: 'success',
        });
        setShowAutocomplete(false);
      },
    });
  };

  return (
    <Box>
      {invoiceDetails?.products.map((product, index) => {
        return (
          <ProductCheckoutComponent
            key={index}
            product={product}
            invoiceId={invoiceId}
          />
        );
      })}
      {showAutocomplete ? (
        <Autocomplete
          PaperComponent={({ children }) => (
            <Paper
              sx={{ backgroundColor: '#F7F7F9', border: '1px solid #E0E0E0' }}
            >
              {children}
            </Paper>
          )}
          disablePortal
          id='combo-box-demo'
          options={productList.sort(
            (a, b) => -b.category.localeCompare(a.category)
          )}
          groupBy={(option) => option.category}
          getOptionLabel={(option) => option.label}
          renderOption={(props, option) => (
            <li {...props}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                  {option.label}
                </Typography>
                <Typography sx={{ fontSize: '12px', fontWeight: '600' }}>
                  AED {option.price}
                </Typography>
              </Box>
            </li>
          )}
          renderGroup={(params) => (
            <li
              key={params.key}
              style={{
                backgroundColor: '#F7F7F9',
              }}
            >
              <ul
                style={{
                  padding: 0,
                  paddingLeft: '16px',
                  backgroundColor: '#F7F7F9',
                }}
              >
                <Box>
                  <ListSubheader
                    sx={{ padding: 0, backgroundColor: '#F7F7F9' }}
                  >
                    {params.group}
                  </ListSubheader>
                </Box>
                {params.children}
              </ul>
            </li>
          )}
          sx={{
            mt: 2,
            px: { lg: 3, xs: 4 },
            alignContent: 'center',
            '& .MuiInputBase-input': {
              fontWeight: '500 !important',
              fontSize: '14px',
            },

            '& .MuiOutlinedInput-root': {
              padding: 0,
              paddingLeft: '8px',
            },
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 600,
            },
          }}
          onChange={(event, newValue) => {
            handleAddProduct(newValue?.id);
          }}
          renderInput={(params) => (
            <InputText
              {...params}
              value={productQuery}
              onChange={(e) => setProductQuery(e.target.value)}
              placeholder='Search product...'
              sx={{
                '& .MuiAutocomplete-endAdornment': {
                  display: 'none',
                },
              }}
            />
          )}
        />
      ) : (
        <Box
          display='flex'
          sx={{ mt: 1, pl: 3, pt: 1 }}
          flexDirection='row'
          onClick={() => setShowAutocomplete(true)}
        >
          <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
          <Body2
            alignItems='center'
            justifyContent='center'
            display='flex'
            sx={{
              ml: 1,
              color: (theme: any) => theme.palette.primary.main,
              cursor: 'pointer',
            }}
          >
            Add Product
          </Body2>
        </Box>
      )}
    </Box>
  );
};

export default ProductsCheckout;
