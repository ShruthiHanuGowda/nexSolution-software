import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useTheme } from '@mui/system';
import { useGetServicesQuery } from 'apis';
import { useGetProducts } from 'apis/Product/ProductApi';
import {
  useAddDiscount,
  useEditDiscount,
} from 'apis/settings/Discount/discount';
import { atom, useAtom } from 'jotai';

import { Body2, Button, Modal, Tab, Tabs } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { ROUTES } from '@flyksoft/routes/router';

import { discountAtom } from '../../AddDiscountPage/AddDiscount/AddDiscount';
import { AddItemModal } from '../../AddItemsModal/AddItemsModal';

import { ProductsTable } from './partials/ProductsTable/ProductsTable';
import { ServiceTable } from './partials/ServicesTable/ServicesTable';
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export const serviceItemOptionSelected = atom([]);
export const productItemOptionSelected = atom([]);

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <>{children}</>}
    </div>
  );
}

export const DiscountTablePage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [discountInfo, setDiscountInfo] = useAtom(discountAtom);
  const [value, setValue] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const { data: Services, isLoading: getServicesLoading } =
    useGetServicesQuery();

  const {
    addDiscount,
    isLoading: addIsLoading,
    isSuccess: addIsSuccess,
  } = useAddDiscount();

  const {
    editDiscountHandler,
    isLoading: editIsLoading,
    isSuccess: editIsSuccess,
  } = useEditDiscount();

  const { data: Products, isLoading: loadingProduct } = useGetProducts(
    '',
    '',
    'category',
    ''
  );
  const [serviceItems, setServiceItems] = useAtom(serviceItemOptionSelected);
  const [productItems, setProductItems] = useAtom(productItemOptionSelected);

  useEffect(() => {
    if (discountInfo) {
      setServiceItems(discountInfo.services);
      setProductItems(discountInfo.products);
    }
  }, [discountInfo]);

  console.log('serviceItems:  ', serviceItems);
  console.log('productItems:  ', productItems);
  console.log('discountInfo:  ', discountInfo);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  const handleClose = () => {
    setOpenModal(false);
  };

  const saveDiscount = () => {
    discountInfo.services = serviceItems.map((srvItm) => {
      delete srvItm.id;
      return {
        ...srvItm,
        services: srvItm.services.map((srvs) => srvs.id),
      };
    });
    discountInfo.products = productItems.map((prdItm) => {
      delete prdItm.id;
      return {
        ...prdItm,
        products: prdItm.products.map((prds) => prds.id),
      };
    });
    if (discountInfo.edit) {
      editDiscountHandler({
        ...discountInfo,
      });
    } else {
      addDiscount({
        ...discountInfo,
      });
    }
  };

  useEffect(() => {
    if (addIsSuccess || editIsSuccess) {
      navigate(ROUTES.SETTING_DISCOUNT_TABLE.main.href);
    }
  }, [addIsSuccess, editIsSuccess]);

  return (
    <Grid
      container
      p={2}
      lg={12}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '700px',
      }}
      direction='column'
      mt={4}
      mb={20}
      ml={3}
    >
      <Grid item justifyContent='space-between' alignItems='center'>
        <Body2 mb={3} fontWeight={600} fontSize={20}>
          {discountInfo?.edit ? 'Edit Discount' : 'New Discount'}
        </Body2>
      </Grid>
      <Grid item>
        <Box
          sx={{
            width: '100%',
            pb: 3,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'end',
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              sx={{
                width: { lg: '240px', xs: '100%' },
                pt: 3,
                '.MuiTabs-indicator': {
                  height: 3,
                },
                '.MuiTabs-flexContainer': {
                  borderBottom: 0,
                },
              }}
              value={value}
              onChange={handleChange}
              aria-label='basic tabs example'
            >
              <Tab label='Services' {...a11yProps(0)} />
              <Tab label='Products' {...a11yProps(1)} />
            </Tabs>
          </Box>
          <Box>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              disabled={getServicesLoading || loadingProduct}
              onClick={() => {
                setOpenModal(true);
              }}
            >
              Add
            </Button>
          </Box>
        </Box>
        <Grid item>
          <CustomTabPanel value={value} index={0}>
            <ServiceTable serviceItemOptionSelected={serviceItems} />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <ProductsTable productItemOptionSelected={productItems} />
          </CustomTabPanel>
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Back
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          disabled={addIsLoading || editIsLoading}
          onClick={() => saveDiscount()}
        >
          Save
        </Button>
        <Modal open={openModal} onClose={handleClose}>
          <AddItemModal
            options={value === 0 ? Services?.results : Products?.results}
            onClose={handleClose}
            title={value === 0 ? 'Add Service' : 'Add Product'}
            type={value === 0 ? 'service' : 'products'}
          />
        </Modal>
      </Box>
    </Grid>
  );
};
