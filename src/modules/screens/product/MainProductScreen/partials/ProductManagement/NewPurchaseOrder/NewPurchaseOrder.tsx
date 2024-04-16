import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Select, styled } from '@mui/material';
import { useTheme } from '@mui/system';
import { useGetVendorDetails, useGetVendors } from 'apis/Vendor/VendorApi';
import { getCurrentDate } from 'helpers/date';
import { atom, useAtom } from 'jotai';

import {
  Body1,
  Body2,
  Box,
  Button,
  MenuItem,
} from '@flyksoft/design/components';
import { Divider, Grid } from '@flyksoft/design/components/importer';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { ROUTES } from '@flyksoft/routes/router';

interface Product {
  id: string;
  name: string;
  quantity: number;
  price: number;
  vat: number;
}

interface Address {
  name: string;
  address: string;
  email: string;
  phone: string;
}

interface Vendor {
  id: string;
  address: string;
  email: string;
  phone: string;
}

interface PurchaseOrder {
  vendor: Vendor;
  recipientAddress: Address;
  orderDate: string;
  products: Product[];
  status: string;
  totalPrice: number;
  totalVat: number;
  totalReceivedPrice: number;
}
export const initialPurchaseOrder = {
  vendor: null,
  recipientAddress: null,
  orderDate: null,
  products: null,
  status: 'close',
  totalPrice: null,
  totalVat: null,
  totalReceivedPrice: null,
};

export const purchaseOrderAtom = atom<PurchaseOrder>(initialPurchaseOrder);
export const NewPurchaseOrder = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const [selectedVendor, setSelectedVendor] = useState(purchaseOrder?.vendor);
  const [error, setError] = useState('');

  const { data: vendors } = useGetVendors(BRANCH_ID);
  const { data: vendorDetail, isLoading } = useGetVendorDetails(
    selectedVendor?.id,
    BRANCH_ID
  );

  return (
    <Grid
      container
      m={{ sm: 2, md: 2, lg: 5 }}
      mr={{ sm: 0, md: 0, lg: 15 }}
      ml={{ xl: 5, lg: 0 }}
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
    >
      <Body1 fontWeight={600} fontSize={18} m={1} mb={3}>
        New purchase order
      </Body1>
      <Divider mb={2} />
      <Grid item mb={2} mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 400,
          }}
          mb={1}
        >
          Vendor
        </Body2>
        <Select
          value={
            vendors?.results.find((vendor) => vendor.id === selectedVendor?.id)
              ?.name || purchaseOrder?.vendor?.name
          }
          onChange={(e) => {
            const selectedVendorName = e.target.value;
            const selectedVendor = vendors?.results?.find(
              (vendor) => vendor.name === selectedVendorName
            );
            setSelectedVendor(selectedVendor);
            setError(null);
          }}
          defaultValue='select category'
          fullWidth
        >
          {vendors?.results?.map((vendor: { name: string; id: string }) => (
            <MenuItem id={vendor.id} value={vendor.name}>
              {vendor.name}
            </MenuItem>
          ))}
        </Select>
        {error && <ErrorTitle>{error}</ErrorTitle>}
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate('/en/product')}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4, width: '115.36px' }}
          variant='contained'
          onClick={() => {
            setPurchaseOrder({
              ...purchaseOrder,
              vendor: {
                id: selectedVendor?.id,
                name: selectedVendor?.name,
                email: vendorDetail?.email,
                address: vendorDetail?.address,
                phone: vendorDetail?.phone,
              },
              orderDate: getCurrentDate(),
            });
            if (selectedVendor) {
              navigate(
                `${ROUTES.PRODUCT_ADD_NEW_PURCHASE_ORDER.main.href}/${selectedVendor?.id}`
              );
            } else {
              setError('Select vendor');
            }
          }}
          loading={isLoading}
        >
          {isLoading ? '' : 'Create'}
        </Button>
      </Box>
    </Grid>
  );
};
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '5px',
});
