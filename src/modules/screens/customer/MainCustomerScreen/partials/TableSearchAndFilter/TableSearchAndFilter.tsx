import { useAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box, IconButton, InputText } from '@flyksoft/design';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';

import { Button } from '@mui/material';
import { customerQuerySearch, initialCustomerQuery, TableFilterDrawer } from './partials';

export const TableSearchAndFilter = () => {
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);
  const { t } = useTranslation();
  const hasFilter =
    customerFilter?.query ||
    customerFilter?.hadFirstAppointment?.start ||
    customerFilter?.hadAppointment?.start ||
    customerFilter?.futureAppointment?.start ||
    customerFilter?.hadFirstAppointment?.end ||
    customerFilter?.hadAppointment?.end ||
    customerFilter?.futureAppointment?.end ||
    customerFilter?.lastAppointmentMinDaysAgo ||
    customerFilter?.hadAppointmentWith ||
    customerFilter?.service;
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
        {hasFilter && (
          <Button
            sx={{ px: 1, mr: 1 }}
            variant='outlined'
            onClick={() =>
              setCustomerFilter(initialCustomerQuery)
            }
          >
            {t('Clear Filters')}
          </Button>
        )}
        <TableFilterDrawer
          open={openTableFilterDrawer}
          onClose={() => setOpenTableFilterDrawer(false)}
        />
      </Box>
    </>
  );
};
