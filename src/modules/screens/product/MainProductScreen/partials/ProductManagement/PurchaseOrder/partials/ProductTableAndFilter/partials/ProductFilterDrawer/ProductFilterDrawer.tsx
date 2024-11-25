import { Select, styled, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { useGetVendors } from 'apis/Vendor/VendorApi';
import dayjs from 'dayjs';
import { atom, useAtom } from 'jotai';
import { FunctionComponent, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Box,
  Button,
  ButtonBase,
  Drawer,
  Grid,
  MenuItem,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { TableFilterDrawerProps } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

export const purchaseOrdersFilterAtom = atom<{
  vendorId: string;
  poNumber: string;
  status: string;
  startDate: string;
  endDate: string;
  page: number;
  itemCount: number;
}>({
  vendorId: '',
  poNumber: '',
  status: '',
  startDate: '',
  endDate: '',
  page: 1,
  itemCount: 10,
});
export const ProductFilterDrawer: FunctionComponent<TableFilterDrawerProps> = (
  props
) => {
  const { t } = useTranslation();
  const [selectedVendor, setSelectedVendor] = useState<{
    id: string;
    name: string;
  }>({
    id: '',
    name: '',
  });
  const [selectedStatus, setSelectedStatus] = useState('');

  const [productDate, setProductDate] = useState<{
    start: string | null,
    end: string | null,
  }>({
    start: null,
    end: null,
  });

  const [purchaseOrders, setPurchaseOrders] = useAtom(purchaseOrdersFilterAtom);

  const { data: vendors } = useGetVendors();
  const handleApply = () => {
    let formattedStartDate;
    let formattedEndDate;

    if (productDate?.start && dayjs(productDate?.start).isValid()) {
      formattedStartDate = dayjs(productDate?.start).format('YYYY-MM-DD');
    }
    if (productDate?.end && dayjs(productDate?.end).isValid()) {
      formattedEndDate = dayjs(productDate?.end).format('YYYY-MM-DD');
    }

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
        <Subtitle2>{t('Filter')}</Subtitle2>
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
          <Title sx={{ mb: 1 }}>{t('Vendor')}</Title>
          <Select
            fullWidth
            id='vendor'
            value={
              vendors?.results.find(
                (vendor) => vendor.id === selectedVendor?.id
              )?.name || t('Select an option')
            }
            onChange={(e) => {
              const selectedVendorName = e.target.value;
              const selectedVendor = vendors?.results?.find(
                (vendor) => vendor.name === selectedVendorName
              );
              if (selectedVendor) {
                setSelectedVendor(selectedVendor);
              }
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
          <Title sx={{ mb: 1 }}>{t('Status')}</Title>
          <Select
            value={selectedStatus || t('Select an option')}
            onChange={(e) => setSelectedStatus(e.target.value)}
            fullWidth
            renderValue={(selected) => selected}
          >
            {[
              { value: 'open', lable: t('open') },
              { value: 'close', lable: t('close') },
              { value: 'received', lable: t('received') },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
        </Grid>
        <Box sx={{ display: 'grid' }}>
          <Title>{t('Date')}</Title>

          <Box>
            <SubTitle>{t('start')}</SubTitle>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
              }}
              value={productDate?.start ? dayjs(productDate?.start) : null}
              onChange={(date) => {
                setProductDate({
                  ...productDate,
                  start: date?.toISOString() ?? null,
                });
              }}
            // renderInput={(params) => <TextField {...params} />}
            />
          </Box>
          <Box>
            <SubTitle>{t('end')}</SubTitle>
            <StyledDatePicker
              value={productDate?.end ? dayjs(productDate?.end) : null}
              onChange={(date) => {
                setProductDate({
                  ...productDate,
                  end: date?.toISOString() ?? null,
                });
              }}
            // renderInput={(params) => <TextField {...params} />}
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
          <Button variant='outlined'>{t('Cancel')}</Button>
          <Button sx={{ px: 4 }} variant='contained' onClick={handleApply}>
            {t('Apply')}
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
