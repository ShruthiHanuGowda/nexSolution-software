import { useTheme } from '@mui/system';
import { formatEnglishDate } from 'helpers/date';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Divider, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';
import AlertModalCustom from '@flyksoft/modules/Components/Share/AlertModalCustom';
import { ROUTES } from '@flyksoft/routes/router';

import { initialPurchaseOrder, purchaseOrderAtom } from '../NewPurchaseOrder';

import { AddMultipleProductModal } from './partials/AddMultipleProducts/AddMultipleProducts';
import { ProductOverview } from './partials/ProductOverview/ProductOverview';

export const Products = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [getPerm, setGetPerm] = useState<boolean>(false);
  const [openProductModal, setOpenProductModal] = useState<boolean>(false);
  const [priceModal, setPriceModal] = useState(false);
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const handleNextClick = () => {
    const invalidProductExists =
      purchaseOrder?.products?.some(
        (product) =>
          product.unitPrice === undefined || product.quantity === undefined
      ) || !purchaseOrder?.products;

    if (invalidProductExists) {
      setPriceModal(true);
    } else {
      navigate('/en/product/purchase-send');
    }
  };


  return (
    <>
      <Grid
        container
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: 'auto',
          maxWidth: '100% !important',
          [theme.breakpoints.down('xl')]: {
            width: '100%',
          },
        }}
        direction='column'
        my={2}
        mx="auto"
      >
        <Grid
          mb={2}
          item
          sx={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <Body1 fontSize={20} fontWeight={600}>
            {t('Purchase Order')}
          </Body1>
        </Grid>
        <Grid item mb={2}>
          <Body1 fontSize={20} fontWeight={500}>
            {t('PO #1')}
          </Body1>
        </Grid>
        <Grid mb={2} item sx={{ display: 'flex', justifyContent: 'row', alignItems: 'center' }}>
          <Grid
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.primary.main,
              width: '20px',
              height: '20px',
            }}
          ></Grid>
          <Grid>
            <Body1 px={1} fontSize={16} fontWeight={500}>
              {t('Open')}
            </Body1>
          </Grid>
        </Grid>
        <Grid
          item
          mt={2}
          sx={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <Grid>
            <Body2
              mb={1}
              fontSize={16}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              {t('Vendor')}
            </Body2>
            <Body1 fontSize={15} fontWeight={500}>
              {purchaseOrder?.vendor?.name}
            </Body1>
          </Grid>
          <Grid>
            <Body2
              mb={1}
              fontSize={16}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              {t('Date Order')}
            </Body2>
            <Body1 fontSize={15} fontWeight={500}>
              {formatEnglishDate(purchaseOrder?.orderDate!)}
            </Body1>
          </Grid>
        </Grid>
        <Grid item mt={4}>
          <ProductOverview />
          {/* if im sure about anything is that we gotta get to a similar undrestanding and mutual workign environment */}
        </Grid>
        <Divider />
        <Grid item>
          <Box
            ml={1.5}
            mt={4}
            display='flex'
            sx={{ mt: 4 }}
            mb={2}
            flexDirection='row'
          >
            <AddSquare
              style={{ cursor: 'pointer', width: 20, height: 20 }}
              onClick={() => navigate(ROUTES.PRODUCT_NEW_PURCHASE.main.href)}
            />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              fontSize={15}
              fontWeight={500}
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => setOpenProductModal(true)}
            >
              {t('Add Product')}
            </Body2>
          </Box>
        </Grid>
        <Divider />
        <Grid
          mt={2}
          sx={{
            display: 'flex',
            justifyContent: 'start',
            alignItems: 'end',
            flexDirection: 'column',
          }}
        >
          <Body1 mb={2} fontWeight={500}>
            {t('Sub Total')}: AED {purchaseOrder?.subTotal}
          </Body1>
          <Body1 mb={2} fontWeight={500}>
            {t('Vat')}: AED {purchaseOrder?.totalVat}
          </Body1>
          <Body1 fontWeight={600}>
            {t('Total')}: AED {(Number(purchaseOrder?.subTotal ?? 0) + Number(purchaseOrder?.totalVat ?? 0)).toFixed(2)}
          </Body1>
        </Grid>
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            pt: 1,
            justifyContent: 'end',
          }}
          mt={20}
        >
          <Button
            variant='outlined'
            sx={{ px: 4 }}
            onClick={() => {
              setPurchaseOrder(initialPurchaseOrder);
              navigate(-1);
            }}
          >
            {t('Cancel')}
          </Button>
          <Button sx={{ px: 5 }} variant='contained' onClick={handleNextClick}>
            {t('Next')}
          </Button>
        </Box>
        <AddMultipleProductModal
          open={openProductModal}
          onClose={() => setOpenProductModal(false)}
        />
        <GetPermissionModal
          open={getPerm}
          onPermission={() => {
            setGetPerm(false);
            navigate('/en/product/purchase-send');
          }}
          onCancelation={() => setGetPerm(false)}
          onClose={() => setGetPerm(false)}
          title='Receive all & Close'
          subtitle='Confirm that all products are received. Inventory will be
updated automatically and the purchase order will be
marked as closed.'
          permButtonText='confirm'
        />
        <AlertModalCustom
          body='Please ensure all products have a price and quantity before proceeding.'
          title=''
          isOpen={priceModal}
          onClose={() => setPriceModal(false)}
          onCancel={() => setPriceModal(false)}
          cancelText='ok'
        />
      </Grid>
    </>
  );
};
