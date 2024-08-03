import { useMediaQuery, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { Box, Hidden } from '@flyksoft/design';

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
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
          pb: "30px"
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
      </Box>
    </>
  );
};
