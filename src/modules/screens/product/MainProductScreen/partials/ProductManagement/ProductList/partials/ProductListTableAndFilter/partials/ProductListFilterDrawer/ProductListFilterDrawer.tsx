import { FunctionComponent, useState } from 'react';
import { Grid, Select, styled, Typography } from '@mui/material';
import { useFetchCategoriesQuery } from 'apis/Category/categoryApi';
import { useGetVendors } from 'apis/Vendor/VendorApi';
import { atom, useAtom } from 'jotai';

import {
  Box,
  Button,
  ButtonBase,
  Drawer,
  MenuItem,
  Subtitle2,
} from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';
import { TableFilterDrawerProps } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

export const productQuerySearch = atom<{
  vendor: string;
  category: string;
  sortBy: string;
  query: string;
}>({
  vendor: '',
  category: '',
  sortBy: 'category',
  query: '',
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

  const { data: vendors } = useGetVendors(BRANCH_ID);
  const { data: categories } = useFetchCategoriesQuery(BRANCH_ID, 'product');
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
          <Title sx={{ mb: 1 }}>Category Name</Title>
          <Select
            fullWidth
            value={
              categories?.data?.results.find(
                (cat) => cat.id === selectedCat?.id
              )?.name || 'Select an option'
            }
            id='category'
            onChange={(e) => {
              const selectedCategoryName = e.target.value;
              const selectedCategory = categories?.data?.results?.find(
                (cat) => cat.name === selectedCategoryName
              );
              setSelectedCat(selectedCategory);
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
          <Title sx={{ mb: 1 }}>Vendor</Title>
          <Select
            // defaultValue='Select an option'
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
        <Grid item mb={2}>
          <Title sx={{ mb: 1 }}>Sort by</Title>
          <Select
            value={selectedSort || 'Select an option'}
            placeholder='category'
            fullWidth
            renderValue={(selected) => selected}
            onChange={(e) => setSelectedSort(e.target.value)}
          >
            {[
              { value: 'category', label: 'category' },
              { value: 'brand', label: 'brand' },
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
          <Button variant='outlined'>Cancel</Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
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

const Title = styled(Typography)({
  color: '#808080',
  fontSize: '16px',
  fontWeight: '500',
});
