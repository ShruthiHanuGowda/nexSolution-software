import { useTheme } from '@emotion/react';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { GetVendorProductsListResponse, useGetVendorProducts } from 'apis/Vendor/VendorApi';
import { useAtom } from 'jotai';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import {
  Box,
  Divider,
  Grid,
  InputText,
  Modal,
  Pagination,
} from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg, SearchSvg } from '@flyksoft/icons/svg';

import { purchaseOrderAtom } from '../../../NewPurchaseOrder';

import { AddProductModalTable } from './AddProductModalTable/AddProductModalTable';

interface MyComponentProps {
  open: boolean;
  onClose: () => void;
}

export const AddMultipleProductModal: React.FunctionComponent<
  MyComponentProps
> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const { id } = useParams();
  const theme = useTheme();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const { data: vendorProducts } = useGetVendorProducts(id!, page, query);

  const [productList, setProductList] = useState<GetVendorProductsListResponse['results']>(
    vendorProducts?.results?.map((result) => ({
      ...result,
      checked: false,
    })) ?? []
  );

  const [productSelected, setProductSelected] = useState<any[]>([]);

  // const isMatch = useMediaQuery(theme.breakpoints.down('lg'));

  useEffect(() => {
    if (vendorProducts) {
      setProductList([
        ...productSelected,
        ...vendorProducts?.results?.map((result: any) => ({
          ...result,
          checked: false,
        })),
      ]);
    }
  }, [vendorProducts]);

  useEffect(() => {
    const selected = productList?.filter((item: any) => item.checked) || [];
    setProductSelected(selected);
  }, [productList]);

  const handleCreate = () => {
    const newProductList = productList?.filter((item) => item.checked) || [];

    // Combine the existing products and new products into one array
    const combinedProducts = [
      ...(purchaseOrder.products || []),
      ...newProductList,
    ];

    // Create a new array that only includes unique products
    const uniqueProducts = Array.from(
      new Set(combinedProducts.map((product) => product.id))
    ).map((id) => {
      let product = combinedProducts.find((product) => product.id === id);
      if (product && product.unitPrice == null) {
        const unitPrice = product.unitPirce ?? product.businessCost;
        const quantity = 1;//(!product.quantity || (product.quantity ?? 0) < 1) ? 1 : product.quantity;
        const subtotal = unitPrice * quantity;
        const vatAmount = subtotal * (product.vat / 100);

        product.vatAmount = vatAmount;
        product.subtotal = subtotal;
        product.total = (subtotal + vatAmount).toFixed(2);
        product.quantity = quantity;
        product.unitPrice = unitPrice;
        product.price = unitPrice;
      }
      return product;
    }).filter(id => !!id);

    setPurchaseOrder({
      ...purchaseOrder,
      products: uniqueProducts ?? [],
    });
    setProductList(vendorProducts?.results ?? []);
    onClose();
  };
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
        setProductList([]);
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
            width: 800,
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
            {t('Add Product')}
          </Typography>
          <Grid mt={2} container justifyContent='space-around'>
            <Grid
              item
              lg={12}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <InputText
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                size='tiny'
                sx={{
                  width: '368px',
                  '& .MuiInputBase-root': {
                    borderRadius: (theme) => theme.spacing(1.9),
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    '& input ': {
                      padding: '8px 16px',
                    },
                  },
                }}
                placeholder={t('Search by name, category or brand')}
                InputProps={{
                  endAdornment: <SearchSvg />,
                }}
              />
            </Grid>
            <Grid item lg={12} mt={2}>
              <AddProductModalTable
                productList={productList}
                setProductList={setProductList}
              />
            </Grid>
            {Math.ceil((vendorProducts?.maxItemsCount ?? 0) / 10) > 1 && (
              <Pagination
                sx={{
                  '& .MuiPaginationItem-previousNext ': {
                    backgroundColor: '#FCFCFC !important',
                  },
                  mt: 2,
                }}
                size={'medium'}
                count={Math.ceil((vendorProducts?.maxItemsCount ?? 0) / 10)}
                defaultPage={1}
                shape='rounded'
                onChange={(event, value) => setPage(value)}
              />
            )}
            <Grid item lg={12} mb={2} mt={2}>
              <Divider />
            </Grid>
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
              }}
            >
              <Button
                sx={{ mr: 1 }}
                variant='outlined'
                onClick={() => onClose()}
              >
                {t('Cancel')}
              </Button>
              <Button sx={{ ml: 2 }} variant='contained' onClick={handleCreate}>
                {t('Create')}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Modal>
  );
};
