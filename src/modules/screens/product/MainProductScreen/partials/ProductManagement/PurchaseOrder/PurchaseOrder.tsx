import { Box } from '@flyksoft/design';

import { ProductsOverview } from './partials/ProductsOverview/ProductOverview';
import { ProductTableAndFilter } from './partials/ProductTableAndFilter/ProductTableAndFilter';

export const PurchaseOrder = () => {
  return (
    <Box>
      <ProductTableAndFilter />
      <ProductsOverview />
    </Box>
  );
};
