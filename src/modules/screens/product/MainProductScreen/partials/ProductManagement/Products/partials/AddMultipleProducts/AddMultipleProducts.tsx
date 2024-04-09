import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Select } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { useGetBrands } from 'apis/Brand/BrandApi';
import { useFetchCategoriesQuery } from 'apis/Category/categoryApi';
import { useGetVendorProducts } from 'apis/Vendor/VendorApi';
import { useAtom } from 'jotai';

import {
  Body2,
  Box,
  Divider,
  Grid,
  MenuItem,
  Modal,
} from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';

import { purchaseOrderAtom } from '../../../NewPurchaseOrder';

import { AddProductModalTable } from './AddProductModalTable/AddProductModalTable';

interface MyComponentProps {
  open: boolean;
  onClose: () => void;
}

export const AddMultipleProductModal: React.FunctionComponent<
  MyComponentProps
> = ({ open, onClose }) => {
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const [selectedCategory, setSelectedCategory] = useState<{
    name: string;
    id: string;
  }>();
  const [selectedBrand, setSelectedBrand] = useState<{
    name: string;
    id: string;
  }>();

  const { id } = useParams();

  const { data: brands } = useGetBrands(BRANCH_ID);
  const { data: categories } = useFetchCategoriesQuery(BRANCH_ID, 'product');

  const { data: vendorProducts } = useGetVendorProducts(
    id,
    selectedBrand?.id,
    selectedCategory?.id
  );

  const [productList, setProductList] = useState(vendorProducts?.results);

  useEffect(() => {
    if (vendorProducts) {
      setProductList(vendorProducts?.results);
    }
  }, [vendorProducts]);

  const handleCreate = () => {
    const newProductList = productList?.filter((item) => item.checked) || [];

    // Combine the existing products and new products into one array
    const combinedProducts = [
      ...(purchaseOrder.products || []),
      ...newProductList,
    ];

    // Create a new array that only includes unique products
    const uniqueProducts = Array.from(
      new Set(combinedProducts.map((product) => product.id))
    ).map((id) => combinedProducts.find((product) => product.id === id));

    setPurchaseOrder({
      ...purchaseOrder,
      products: uniqueProducts,
    });
    onClose();
  };
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
        setProductList([]);
        onClose();
      }}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 800,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          }}
        >
          <Grid
            sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
            onClick={() => onClose()}
          >
            <CloseSvg
              style={{ width: '30px', height: '30px', cursor: 'pointer' }}
            />
          </Grid>
          <Typography
            mt={1}
            id='transition-modal-title'
            variant='h6'
            component='h2'
            fontSize={20}
            fontWeight={600}
          >
            Add Product
          </Typography>
          <Grid mt={2} container justifyContent='space-around'>
            <Grid
              item
              lg={12}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Grid item mr={1} lg={8}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Category
                </Body2>
                <Select
                  defaultValue='select category'
                  fullWidth
                  value={
                    categories?.results.find(
                      (cat) => cat.id === selectedCategory?.id
                    )?.name || ''
                  }
                  id='category'
                  onChange={(e) => {
                    const selectedCategoryName = e.target.value;
                    const selectedCategory = categories?.results?.find(
                      (cat) => cat.name === selectedCategoryName
                    );
                    setSelectedCategory(selectedCategory);
                  }}
                >
                  {categories?.results?.map(
                    (cat: { name: string; id: string }) => (
                      <MenuItem id={cat.id} value={cat.name}>
                        {cat.name}
                      </MenuItem>
                    )
                  )}
                </Select>
              </Grid>
              <Grid item lg={8}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Brand Names
                </Body2>
                <Select
                  defaultValue='select brand'
                  fullWidth
                  id='brand'
                  value={
                    brands?.results.find(
                      (brand) => brand.id === selectedBrand?.id
                    )?.name || ''
                  }
                  onChange={(e) => {
                    const selectedBrandName = e.target.value;
                    const selectedBrand = brands?.results?.find(
                      (brand) => brand.name === selectedBrandName
                    );
                    setSelectedBrand(selectedBrand);
                  }}
                >
                  {brands?.results?.map(
                    (brand: { name: string; id: string }) => (
                      <MenuItem id={brand.id} value={brand.name}>
                        {brand.name}
                      </MenuItem>
                    )
                  )}
                </Select>
              </Grid>
            </Grid>
            <Grid item lg={12} mt={4}>
              <AddProductModalTable
                productList={productList}
                setProductList={setProductList}
              />
            </Grid>
            <Grid item lg={12} mb={2} mt={6}>
              <Divider />
            </Grid>
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
              }}
            >
              <Button
                mr={2}
                sx={{ mr: 1 }}
                variant='outlined'
                onClick={() => onClose()}
              >
                Cancel
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important' }}
                variant='contained'
                onClick={handleCreate}
              >
                Create
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Modal>
  );
};
