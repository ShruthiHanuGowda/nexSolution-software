import { useState } from 'react';

import { Box, IconButton, InputText } from '@flyksoft/design';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';

import { TableFilterDrawer } from './partials';

export const TableSearchAndFilter = () => {
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
  return (
    <>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'end' }}>
        <InputText
          size='tiny'
          sx={{
            width: '360px',
            '& .MuiInputBase-root': {
              borderRadius: (theme) => theme.spacing(1.9),
              backgroundColor: (theme) => theme.palette.background.paper,

              '& input ': {
                padding: '10px 16px',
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
            px: 1.5,
            py: 1.3,
            borderRadius: '15px',
          }}
        >
          <FilterSvg />
        </IconButton>
        <TableFilterDrawer
          open={openTableFilterDrawer}
          onClose={() => setOpenTableFilterDrawer(false)}
        />
      </Box>
    </>
  );
};
