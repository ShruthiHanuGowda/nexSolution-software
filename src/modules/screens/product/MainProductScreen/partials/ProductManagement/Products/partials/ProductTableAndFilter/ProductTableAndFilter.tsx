import { useState } from 'react';
import { Box } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { IconButton } from '@flyksoft/design/components/importer';
import { ProductFilterDrawer } from './partials/ProductFilterDrawer/ProductFilterDrawer';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';
export const ProductTableAndFilter = () => {
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          alignItems: 'end',
        }}
      >
        <InputText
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
          placeholder='Search by name or phone number'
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
            borderRadius: '15px',
          }}
        >
          <FilterSvg />
        </IconButton>
        <ProductFilterDrawer
          open={openTableFilterDrawer}
          onClose={() => setOpenTableFilterDrawer(false)}
        />
      </Box>
    </>
  );
};
