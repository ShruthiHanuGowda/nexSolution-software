import { useTheme } from '@mui/material';

import { Box } from '@flyksoft/design';

import { ProductListOverviewTable } from './partials/ProductListOverviewTable/ProductListOverviewTable';
export const ProductListOverview = () => {
  const theme = useTheme();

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
        {/* <Hidden lgDown> */}
        <Box sx={{ flex: 1 }}>
          <ProductListOverviewTable />
        </Box>
        {/* </Hidden> */}
        {/* <Hidden lgUp>
          <ProductListOverviewTableMobile />
        </Hidden> */}

      </Box>
    </>
  );
};
