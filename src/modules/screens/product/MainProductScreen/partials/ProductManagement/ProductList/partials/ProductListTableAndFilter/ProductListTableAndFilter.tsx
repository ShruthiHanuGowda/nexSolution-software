import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@mui/material';
import { useAtom } from 'jotai';

import { Box, IconButton } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';

import {
  ProductListFilterDrawer,
  productQuerySearch,
} from './partials/ProductListFilterDrawer/ProductListFilterDrawer';
export const ProductListTableAndFilter = () => {
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
  const [productFilter, setProductFilter] = useAtom(productQuerySearch);
  const hasFilterProduct =
    productFilter.vendor || productFilter.category || productFilter.query;
  const { t } = useTranslation();
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        mb={4}
        ml={4}
        mt={6}
      >
        <Box>
          <InputText
            value={productFilter?.query}
            onChange={(e) =>
              setProductFilter({ ...productFilter, query: e.target.value })
            }
            size='tiny'
            sx={{
              width: '368px',
              '& .MuiInputBase-root': {
                borderRadius: (theme) => theme.spacing(1.9),
                backgroundColor: (theme) => theme.palette.background.paper,
                boxShadow: (theme) => theme.shadows[11],
                '& input ': {
                  padding: '8px 16px',
                },
              },
            }}
            placeholder={t('Search by name or phone number')}
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
          />
          <IconButton
            onClick={() => setOpenTableFilterDrawer(true)}
            sx={{
              backgroundColor: (theme) => theme.palette.primary.main,
              boxShadow: (theme) => theme.shadows[13],
              mr: 1,
              '&:hover': {
                backgroundColor: (theme) => theme.palette.primary.main,
              },
              p: 1,
              ml: 3,
              borderRadius: '15px',
            }}
          >
            <FilterSvg />
          </IconButton>
          {hasFilterProduct && (
            <Button
              mr={1}
              sx={{ px: 1 }}
              variant='outlined'
              onClick={() =>
                setProductFilter({
                  vendor: '',
                  category: '',
                  sortBy: 'category',
                  query: '',
                })
              }
            >
              {t('Clear Filters')}
            </Button>
          )}
        </Box>
      </Box>
      <ProductListFilterDrawer
        open={openTableFilterDrawer}
        onClose={() => setOpenTableFilterDrawer(false)}
      />
    </>
  );
};
