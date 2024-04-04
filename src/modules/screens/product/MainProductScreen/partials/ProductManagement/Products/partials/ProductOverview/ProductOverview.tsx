import { Box, Hidden, useTheme } from '@flyksoft/design';

import { ProductOverviewTable } from './partials/ProductOverViewTable';
import { ProductOverviewTableMobile } from './partials/ProductOverviewTableMobile';

export const ProductOverview = () => {
  const theme = useTheme();

  return (
    <>
      <Hidden lgDown>
        <Box sx={{ flex: 1 }}>
          <ProductOverviewTable />
        </Box>
      </Hidden>
      <Hidden lgUp>
        <ProductOverviewTableMobile />
      </Hidden>
    </>
  );
};
