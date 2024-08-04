import { Select, styled } from '@mui/material';
import { useTheme } from '@mui/system';
import { GetVendorProductsListResponse, useGetVendorDetails, useGetVendors } from 'apis/Vendor/VendorApi';
import { getCurrentDate } from 'helpers/date';
import { atom, useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import {
  Body1,
  Body2,
  Box,
  Button,
  MenuItem,
} from '@flyksoft/design/components';
import { Divider, Grid } from '@flyksoft/design/components/importer';
import { ROUTES } from '@flyksoft/routes/router';



interface Address {
  name: string;
  address: string;
  email: string;
  phone: string;
}

interface Vendor {
  id: string;
  address: string;
  name: string;
  email: string;
  phone: string;
}

interface PurchaseOrder {
  vendor: Vendor | null;
  recipientAddress: Address | null;
  orderDate: string | null;
  products: GetVendorProductsListResponse['results'];
  status: string;
  totalPrice: string;
  totalVat: string;
  subTotal: string;
  totalReceivedPrice: string;
}
export const initialPurchaseOrder = {
  vendor: null,
  recipientAddress: null,
  orderDate: null,
  products: [],
  status: 'close',
  totalPrice: "0",
  totalVat: "0",
  subTotal: "0",
  totalReceivedPrice: "0",
};

export const purchaseOrderAtom = atom<PurchaseOrder>(initialPurchaseOrder);
export const NewPurchaseOrder = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { t } = useTranslation();
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const [selectedVendor, setSelectedVendor] = useState<{ id: string, name: string } | undefined>(purchaseOrder?.vendor ? {
    id: purchaseOrder?.vendor?.id,
    name: purchaseOrder?.vendor?.name,
  } : undefined);
  const [error, setError] = useState<string | null>('');

  const { data: vendors } = useGetVendors();
  const { data: vendorDetail, isLoading } = useGetVendorDetails(
    selectedVendor?.id!
  );

  useEffect(() => {
    if (!selectedVendor) {
      setSelectedVendor(vendors?.[0]);
    }
  }, [vendors])

  return (
    <Grid
      container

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
        {t('New purchase order')}
      </Body1>
      <Divider sx={{ mb: 2 }} />
      <Grid item mb={2} mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 400,
          }}
          mb={1}
        >
          {t('Vendor')}
        </Body2>
        <Select
          value={
            vendors?.results.find((vendor) => vendor.id === selectedVendor?.id)
              ?.name || purchaseOrder?.vendor?.name || vendors?.results?.[0]?.name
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
          {t('Cancel')}
        </Button>
        <Button
          sx={{ px: 4, width: '115.36px' }}
          variant='contained'
          onClick={() => {
            if (!selectedVendor) {
              setError('Select vendor');
              return;
            }
            setPurchaseOrder({
              ...purchaseOrder,
              vendor: {
                id: selectedVendor?.id,
                name: selectedVendor?.name,
                email: vendorDetail?.email ?? '',
                address: vendorDetail?.address ?? '',
                phone: vendorDetail?.phone ?? '',
              },
              orderDate: getCurrentDate(),
            });

            navigate(
              `${ROUTES.PRODUCT_ADD_NEW_PURCHASE_ORDER.main.href}/${selectedVendor?.id}`
            );

          }}
          loading={isLoading}
        >
          {isLoading ? '' : t('Create')}
        </Button>
      </Box>
    </Grid>
  );
};
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '5px',
});
