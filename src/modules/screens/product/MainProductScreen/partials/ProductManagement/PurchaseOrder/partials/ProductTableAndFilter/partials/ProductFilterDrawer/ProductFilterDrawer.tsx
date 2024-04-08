import { FunctionComponent, useState } from 'react';
import { Select, styled, TextField, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { useGetVendors } from 'apis/Vendor/VendorApi';
import dayjs from 'dayjs';
import { atom, useAtom } from 'jotai';

import {
  Box,
  Button,
  ButtonBase,
  Drawer,
  Grid,
  MenuItem,
  Subtitle2,
} from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';
import { TableFilterDrawerProps } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

export const purchaseOrdersFilterAtom = atom<{
  vendorId: string;
  poNumber: number;
  status: string;
  startDate: string;
  endDate: string;
}>({
  vendorId: '',
  poNumber: '',
  status: '',
  startDate: '',
  endDate: '',
});
export const ProductFilterDrawer: FunctionComponent<TableFilterDrawerProps> = (
  props
) => {
  const [selectedVendor, setSelectedVendor] = useState<{
    id: string;
    name: string;
  }>({
    id: '',
    name: '',
  });
  const [selectedStatus, setSelectedStatus] = useState('');

  const [productDate, setProductDate] = useState({
    start: '',
    end: '',
  });

  const [purchaseOrders, setPurchaseOrders] = useAtom(purchaseOrdersFilterAtom);

  console.log('productDate', productDate);
  const { data: vendors } = useGetVendors(BRANCH_ID);
  const handleApply = () => {
    let formattedStartDate;
    let formattedEndDate;

    if (productDate?.start && dayjs(productDate?.start).isValid()) {
      formattedStartDate = dayjs(productDate?.start).format('YYYY-MM-DD');
    }
    if (productDate?.end && dayjs(productDate?.end).isValid()) {
      formattedEndDate = dayjs(productDate?.end).format('YYYY-MM-DD');
    }
    console.log('productDate', formattedStartDate, formattedEndDate);

    setPurchaseOrders({
      ...purchaseOrders,
      vendorId: selectedVendor?.id,
      poNumber: '',
      status: selectedStatus,
      startDate: formattedStartDate ?? '',
      endDate: formattedEndDate ?? '',
    });
    props.onClose();
  };
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        height: '100%',
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <ButtonBase onClick={props.onClose}>
          <CloseSvg />
        </ButtonBase>
        <Subtitle2>Filter</Subtitle2>
      </Box>
      <Box
        sx={{
          display: 'flex',
          gap: 4,
          flexDirection: 'column',
          height: 'calc(100% - 100px)',
        }}
      >
        <Grid item mb={1}>
          <Title sx={{ mb: 1 }}>Vendor</Title>
          <Select
            fullWidth
            id='vendor'
            value={
              vendors?.results.find(
                (vendor) => vendor.id === selectedVendor?.id
              )?.name || 'Select an option'
            }
            onChange={(e) => {
              const selectedVendorName = e.target.value;
              const selectedVendor = vendors?.results?.find(
                (vendor) => vendor.name === selectedVendorName
              );
              setSelectedVendor(selectedVendor);
            }}
            renderValue={(selected) => selected}
          >
            {vendors?.results?.map((vendor: { name: string; id: string }) => (
              <MenuItem id={vendor.id} value={vendor.name}>
                {vendor.name}
              </MenuItem>
            ))}
          </Select>
        </Grid>
        <Grid item mb={1}>
          <Title sx={{ mb: 1 }}>Status</Title>
          <Select
            value={selectedStatus || 'Select an option'}
            onChange={(e) => setSelectedStatus(e.target.value)}
            fullWidth
            renderValue={(selected) => selected}
          >
            {[
              { value: 'open', lable: 'open' },
              { value: 'close', lable: 'close' },
              { value: 'received', lable: 'received' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
        </Grid>
        <Box sx={{ display: 'grid' }}>
          <Title>Date</Title>

          <Box>
            <SubTitle>start</SubTitle>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
              }}
              value={productDate?.start}
              onChange={(date) => {
                setProductDate({
                  ...productDate,
                  start: date,
                });
              }}
              renderInput={(params) => <TextField {...params} />}
            />
          </Box>
          <Box>
            <SubTitle>end</SubTitle>
            <StyledDatePicker
              value={productDate?.end}
              onChange={(date) => {
                setProductDate({
                  ...productDate,
                  end: date,
                });
              }}
              renderInput={(params) => <TextField {...params} />}
            />
          </Box>
        </Box>
        <Box
          mt={20}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: 2,
            py: 4,
            mt: 'auto',
          }}
        >
          <Button variant='outlined'>Cancel</Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            onClick={handleApply}
          >
            Apply
          </Button>
        </Box>
      </Box>
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
            },
          }}
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '11px 14px',
  },
});
const SubTitle = styled(Typography)({
  color: '#808080',
  fontSize: '12px',
  fontWeight: '500',
});
const Title = styled(Typography)({
  color: '#808080',
  fontSize: '16px',
  fontWeight: '500',
});
