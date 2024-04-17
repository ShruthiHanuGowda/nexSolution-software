import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ButtonBase } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/system';
import { formatDate } from 'helpers/date';
import { useAtomValue } from 'jotai';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import { Subtitle3 } from '@flyksoft/design';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Divider, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { MoreDotsSvg, PasswordSvg } from '@flyksoft/icons/svg';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { ArchiveSvg } from '@flyksoft/icons/svg/common/ArchiveSvg';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';
import AlertModalCustom from '@flyksoft/modules/Components/Share/AlertModalCustom';
import { ROUTES } from '@flyksoft/routes/router';

import { purchaseOrderAtom } from '../NewPurchaseOrder';

import { AddMultipleProductModal } from './partials/AddMultipleProducts/AddMultipleProducts';
import { AddSingleProduct } from './partials/AddSingleProduct/AddSingleProduct';
import { ProductOverview } from './partials/ProductOverview/ProductOverview';

export const Products = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [getPerm, setGetPerm] = useState<boolean>(false);
  const [addSingleProd, setAddSingleProd] = useState<boolean>(false);
  const [priceModal, setPriceModal] = useState(false);
  const purchaseOrder = useAtomValue(purchaseOrderAtom);

  const handleNextClick = () => {
    const invalidProductExists =
      purchaseOrder?.products?.some(
        (product) =>
          product.price === undefined || product.quantity === undefined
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
        m={2}
      >
        <Grid
          mb={2}
          Item
          sx={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <Body1 fontSize={20} fontWeight={600}>
            Purchase Order
          </Body1>
          <ButtonBase onClick={(event) => event.stopPropagation()}>
            <PopupState variant='popover' popupId='demo-popup-menu'>
              {(popupState) => (
                <>
                  <ButtonBase
                    {...bindTrigger(popupState)}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    <MoreDotsSvg color='primary' />
                  </ButtonBase>
                  <Menu
                    slotProps={{
                      paper: {
                        sx: {
                          border: (theme) =>
                            `1px solid ${theme.palette.grey[400]}`,
                          boxShadow: (theme) => theme.shadows[14],
                          borderRadius: (theme) => theme.spacing(1.2),
                        },
                      },
                    }}
                    {...bindMenu(popupState)}
                  >
                    <MenuItem
                      sx={{ gap: 1, py: 1 }}
                      onClick={() => console.log('sdf')}
                    >
                      <ArchiveSvg />
                      <Subtitle3>Archive</Subtitle3>
                    </MenuItem>
                    <MenuItem
                      sx={{ gap: 1, py: 1 }}
                      onClick={() => console.log('sdf')}
                    >
                      <PasswordSvg />
                      <Subtitle3>Change password</Subtitle3>
                    </MenuItem>
                  </Menu>
                </>
              )}
            </PopupState>
          </ButtonBase>
        </Grid>
        <Grid Item mb={2}>
          <Body1 fontSize={20} fontWeight={500}>
            PO #1
          </Body1>
        </Grid>
        <Grid mb={2} Item sx={{ display: 'flex', justifyContent: 'row' }}>
          <Grid
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.primary.main,
              width: '20px',
              height: '20px',
            }}
          ></Grid>
          <Grid>Open</Grid>
        </Grid>
        <Grid
          Item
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
              Vendor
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
              Date Order
            </Body2>
            <Body1 fontSize={15} fontWeight={500}>
              {formatDate(purchaseOrder?.orderDate)}
            </Body1>
          </Grid>
        </Grid>
        <Grid Item mt={4}>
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
              onClick={() => setAddSingleProd(true)}
            >
              Add Product
            </Body2>
          </Box>
          {addSingleProd && <AddSingleProduct />}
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
            Sub Total: AED {purchaseOrder?.totalReceivedPrice}
          </Body1>
          <Body1 mb={2} fontWeight={500}>
            Vat: AED {purchaseOrder?.totalVat}
          </Body1>
          <Body1 fontWeight={600}>Total: AED {purchaseOrder?.totalPrice}</Body1>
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
            onClick={() => navigate(-1)}
          >
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 5 }}
            variant='contained'
            onClick={handleNextClick}
          >
            Next
          </Button>
        </Box>
        <AddMultipleProductModal
          open={addSingleProd}
          onClose={() => setAddSingleProd(false)}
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
