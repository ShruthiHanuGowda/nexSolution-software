import { Button } from '@mui/material';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const hasFilter =
    purchaseOrdersFilter.vendorId ||
    purchaseOrdersFilter.poNumber ||
    purchaseOrdersFilter.status ||
    purchaseOrdersFilter.startDate ||
    purchaseOrdersFilter.endDate;
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          padding: '20px 0',
          background: '#F7F7F9',
          zIndex: 100,
        }}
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
            placeholder={t('Search by PO')}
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
              mr: 1,
              p: 1,
              ml: 3,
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
                setPurchaseOrdersFilter({
                  ...purchaseOrdersFilter,
                  vendorId: '',
                  poNumber: '',
                  status: '',
                  startDate: '',
                  endDate: '',
                })
              }
            >
              {t('Clear Filters')}
            </Button>
          )}
        </Box>
      </Box>
      <ProductFilterDrawer
        open={openTableFilterDrawer}
        onClose={() => setOpenTableFilterDrawer(false)}
      />
    </>
  );
};
