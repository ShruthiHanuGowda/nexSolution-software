import { useState } from 'react';
import { Box } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { IconButton } from '@flyksoft/design/components/importer';
import { ProductListFilterDrawer } from './partials/ProductListFilterDrawer/ProductListFilterDrawer';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';
export const ProductListTableAndFilter = () => {
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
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
              ml: 3,
              borderRadius: '15px',
            }}
          >
            <FilterSvg />
          </IconButton>
        </Box>
      </Box>
      <ProductListFilterDrawer
        open={openTableFilterDrawer}
        onClose={() => setOpenTableFilterDrawer(false)}
      />
    </>
  );
};
