import { Autocomplete, ListSubheader, Paper, Typography } from '@mui/material';
import { useAddInvoiceProduct } from 'apis/Invoice/invoiceApi';
import { useGetProducts } from 'apis/Product/ProductApi';
import { useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Body2, Box, InputText } from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

const ProductsCheckout = ({ invoiceId }) => {
  const [productList, setProductList] = useState<any[]>([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const setAlert = useSetAtom(alertAtom);
  const { t } = useTranslation();

  // Fetch all products initially
  const { data: allProducts, isLoading } = useGetProducts(
    '',
    '',
    'category',
    inputValue,
    1,
    10
  );

  useEffect(() => {
    if (allProducts?.results) {
      const products = allProducts.results.map((item) => ({
        category: item.category,
        label: item.name,
        id: item.id,
        price: item.price,
        brand: item.brand,
        barcode: item.barcode, // make sure to include the barcode
      }));
      setProductList(products);
    }
  }, [allProducts]);

  const addInvoiceProduct = useAddInvoiceProduct(invoiceId);

  const handleAddProduct = (productId) => {
    if (!productId) return;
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
          options={productList.sort(
            (a, b) => -b.category.localeCompare(a.category)
          )}
          groupBy={(option) => option.category}
          getOptionLabel={(option) => option.label} // This will display the name
          filterOptions={(options, state) =>
            options.filter(
              (option) =>
                option.label
                  .toLowerCase()
                  .includes(state.inputValue.toLowerCase()) ||
                option?.barcode?.includes(state.inputValue)
            )
          } // Filter based on label or barcode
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
          inputValue={inputValue}
          onInputChange={(event, newInputValue) => {
            setInputValue(newInputValue);
          }}
          renderInput={(params) => (
            <InputText
              {...params}

              placeholder={t('Search product by name or barcode')}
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
              color: (theme) => theme.palette.primary.main,
              cursor: 'pointer',
            }}
          >
            {t('Add Product')}
          </Body2>
        </Box>
      )}
    </Box>
  );
};

export default ProductsCheckout;
