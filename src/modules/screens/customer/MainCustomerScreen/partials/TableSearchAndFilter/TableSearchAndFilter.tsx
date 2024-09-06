import { useAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box, IconButton, InputText } from '@flyksoft/design';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';

import { customerQuerySearch, TableFilterDrawer } from './partials';

export const TableSearchAndFilter = () => {
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);
  const { t } = useTranslation();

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
          value={customerFilter?.query}
          onChange={(e) =>
            setCustomerFilter({
              ...customerFilter,
              page: 1,
              query: e.target.value,
            })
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
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            p: 1,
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
