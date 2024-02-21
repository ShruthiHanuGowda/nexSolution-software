import { useState } from 'react';
import { Box } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { IconButton } from '@flyksoft/design/components/importer';
import { ProductFilterDrawer } from './partials/ProductFilterDrawer/ProductFilterDrawer';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { MoreDotsSvg } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditFillSvg } from '@flyksoft/icons/svg/common/EditFillSvg';
import { ButtonBase } from '@flyksoft/design/components/importer';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { RotateLeftSvg } from '@flyksoft/icons/svg/common/RotateLeft';

export const ProductTableAndFilter = () => {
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
      <ProductFilterDrawer
        open={openTableFilterDrawer}
        onClose={() => setOpenTableFilterDrawer(false)}
      />
    </>
  );
};
