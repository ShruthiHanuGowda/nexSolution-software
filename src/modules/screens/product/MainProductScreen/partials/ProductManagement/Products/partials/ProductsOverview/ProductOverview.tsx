import { useNavigate } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';

import { Box, Hidden, IconButton, Pagination } from '@flyksoft/design';
import { AddSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

import { ProductOverviewTableMobile } from './partials/ProductOverviewMobile/ProductOverviewMobile';

import { ProductOverviewTable } from './partials/ProductOverviewTable/ProductOverviewTable';
export const ProductsOverview = () => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();
  return (
    <>
      <Box
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Hidden lgDown>
          <Box sx={{ flex: 1 }}>
            <ProductOverviewTable />
          </Box>
        </Hidden>
        <Hidden lgUp>
          <ProductOverviewTableMobile />
        </Hidden>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: { lg: 4, xs: 2 },
            pt: 4,
            '& button': {
              fontWeight: 600,
            },
            pb: { lg: 0, xs: 3 },
          }}
        >
          <Pagination
            sx={{
              '& .MuiPaginationItem-previousNext ': {
                backgroundColor: '#FCFCFC !important',
              },
            }}
            size={!isMatch ? 'large' : 'medium'}
            count={4}
            defaultPage={0}
            shape='rounded'
          />

          <IconButton
            onClick={() => navigate(ROUTES.ADD_CUSTOMER.main.href)}
            sx={{
              backgroundColor: (theme) => theme.palette.primary.main,
              boxShadow: (theme) => theme.shadows[13],
              '&:hover': {
                backgroundColor: (theme) => theme.palette.primary.main,
              },
              px: { lg: 1.5, xs: 1 },
              py: { lg: 1.3, xs: 1 },
              borderRadius: '15px',
            }}
          >
            <AddSvg />
          </IconButton>
        </Box>
      </Box>
    </>
  );
};
