import React, { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components';
import { useTheme } from '@mui/system';
import {
  Button,
  Tab,
  Tabs,
  Modal,
} from '@flyksoft/design/components';
import { ServiceTable } from '../../AddNewDiscountTablePage/DiscountTablePage/partials/ServicesTable/ServicesTable';
import { ProductsTable } from '../../AddNewDiscountTablePage/DiscountTablePage/partials/ProductsTable/ProductsTable';
import { AddItemModal } from '../../AddItemsModal/AddItemsModal';
import { useNavigate } from 'react-router';
import { ROUTES } from '@flyksoft/routes/router';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}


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

export const DailyDealsTablePage = () => {
  const theme = useTheme();
  const [openModal, setOpenModal] = useState(false);
  const [openModalProduct, setOpenModalProduct] = useState(false);
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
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
    setOpenModal(false)
  }
  const handleCloseProduct = () => {
    setOpenModalProduct(false)
  }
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
          New Daily Deals
        </Body2>
      </Grid>
      <Grid item>
        <Box sx={{ width: '100%', pb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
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
              onClick={() => { value === 0 ? setOpenModal(true) : setOpenModalProduct(true) }}
            >
              Add
            </Button>
          </Box>
        </Box>
        <Grid item>
          <CustomTabPanel value={value} index={0}>
            <ServiceTable />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <ProductsTable />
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
          onClick={() => navigate(ROUTES.SETTING_DAILY_DEALS_TABLE.main.href)}
        >
          Save
        </Button>
      </Box>
      <Modal open={openModal} onClose={handleClose}>
        <AddItemModal
          onClose={handleClose}
          title='Add Service'
        />
      </Modal>
      <Modal open={openModalProduct} onClose={handleCloseProduct}>
        <AddItemModal
          onClose={handleCloseProduct}
          title='Add Product'
        />
      </Modal>
    </Grid>
  )
}