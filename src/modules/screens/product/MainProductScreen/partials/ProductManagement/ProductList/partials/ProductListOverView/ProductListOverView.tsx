import { useNavigate } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';
import { Box, Hidden, IconButton, Pagination } from '@flyksoft/design';
import { ProductListOverviewTableMobile } from './partials/ProductListOverviewMobile/ProductListOverviewMobile';
import { ProductListOverviewTable } from './partials/ProductListOverviewTable/ProductListOverviewTable';
export const ProductListOverview = () => {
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
          justifyContent: 'start',
        }}
      >
        <Hidden lgDown>
          <Box sx={{ flex: 1 }}>
            <ProductListOverviewTable />
          </Box>
        </Hidden>
        <Hidden lgUp>
          <ProductListOverviewTableMobile />
        </Hidden>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pt: 4,
            '& button': {
              fontWeight: 600,
            },
          }}
          ml={4}
          mb={4}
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
        </Box>
      </Box>
    </>
  );
};
