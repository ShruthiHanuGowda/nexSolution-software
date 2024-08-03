import { Grid, Select, styled, Typography } from '@mui/material';
import { useFetchCategoriesQuery } from 'apis/Category/categoryApi';
import { useGetVendors } from 'apis/Vendor/VendorApi';
import { atom, useAtom } from 'jotai';
import { FunctionComponent, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Box,
  Button,
  ButtonBase,
  Drawer,
  MenuItem,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { TableFilterDrawerProps } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

export const productQuerySearch = atom<{
  vendor: string;
  category: string;
  sortBy: string;
  query: string;
  page: number,
  itemCount: number,
}>({
  vendor: '',
  category: '',
  sortBy: 'category',
  query: '',
  page: 1,
  itemCount: 10
});

export const ProductListFilterDrawer: FunctionComponent<
  TableFilterDrawerProps
> = (props) => {
  const [selectedSort, setSelectedSort] = useState('category');
  const [selectedCat, setSelectedCat] = useState<{
    id: string;
    name: string;
  }>({
    id: '',
    name: '',
  });
  const [selectedVendor, setSelectedVendor] = useState<{
    id: string;
    name: string;
  }>({
    id: '',
    name: '',
  });

  const [productFilter, setProductFilter] = useAtom(productQuerySearch);

  const { data: vendors } = useGetVendors();
  const { data: categories } = useFetchCategoriesQuery('product');
  const { t } = useTranslation();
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
          <Title sx={{ mb: 1 }}>{t('Category Name')}</Title>
          <Select
            fullWidth
            value={
              categories?.data?.results.find(
                (cat) => cat.id === selectedCat?.id
              )?.name || t('Select an option')
            }
            id='category'
            onChange={(e) => {
              const selectedCategoryName = e.target.value;
              const selectedCategory = categories?.data?.results?.find(
                (cat) => cat.name === selectedCategoryName
              );
              if (selectedCategory) {
                setSelectedCat(selectedCategory);
              }
            }}
            renderValue={(selected) => selected}
          >
            {categories?.data?.results?.map(
              (cat: { name: string; id: string }) => (
                <MenuItem id={cat.id} value={cat.name}>
                  {cat.name}
                </MenuItem>
              )
            )}
          </Select>
        </Grid>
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
                setSelectedVendor({
                  name: selectedVendor.name,
                  id: selectedVendor.id,
                });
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
        <Grid item mb={2}>
          <Title sx={{ mb: 1 }}>{t('Sort by')}</Title>
          <Select
            value={selectedSort || t('Select an option')}
            placeholder={t('category')}
            fullWidth
            renderValue={(selected) => selected}
            onChange={(e) => setSelectedSort(e.target.value)}
          >
            {[
              { value: 'category', label: t('category') },
              { value: 'brand', label: t('brand') },
            ].map((i) => (
              <MenuItem value={i.value}>{i.label}</MenuItem>
            ))}
          </Select>
        </Grid>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: 2,
            py: 4,
            mt: 'auto',
          }}
        >
          <Button variant='outlined'>{t('Cancel')}</Button>
          <Button
            sx={{ px: 4 }}
            variant='contained'
            onClick={() => {
              setProductFilter({
                ...productFilter,
                vendor: selectedVendor?.id,
                category: selectedCat?.id,
                sortBy: selectedSort,
              });
              props.onClose();
            }}
          >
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

const Title = styled(Typography)({
  color: '#808080',
  fontSize: '16px',
  fontWeight: '500',
});
