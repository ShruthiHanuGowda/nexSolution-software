import { useState } from 'react';
import { useAtom } from 'jotai';

import { Box, IconButton } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';

import {
  ProductFilterDrawer,
  purchaseOrdersFilterAtom,
} from './partials/ProductFilterDrawer/ProductFilterDrawer';

export const ProductTableAndFilter = () => {
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
  const [purchaseOrdersFilter, setPurchaseOrdersFilter] = useAtom(
    purchaseOrdersFilterAtom
  );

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
            value={purchaseOrdersFilter?.poNumber}
            onChange={(e) => {
              setPurchaseOrdersFilter({
                ...purchaseOrdersFilter,
                poNumber: e.target.value,
              });
            }}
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
            placeholder='Search by PO'
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
          />
          <IconButton
            onClick={() => setOpenTableFilterDrawer(true)}
            sx={{
              backgroundColor: (theme) => theme.palette.primary.main,
              boxShadow: (theme) => theme.shadows[13],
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
        </Box>
      </Box>
      <ProductFilterDrawer
        open={openTableFilterDrawer}
        onClose={() => setOpenTableFilterDrawer(false)}
      />
    </>
  );
};
