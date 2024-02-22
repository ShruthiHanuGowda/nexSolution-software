import React from 'react';
import { Box, Hidden, IconButton, Pagination } from '@flyksoft/design';

export const ProductOverview = () => {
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
