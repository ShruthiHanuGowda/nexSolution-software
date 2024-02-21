import { Box } from '@flyksoft/design';
import { ProductTableAndFilter } from './partials/ProductTableAndFilter/ProductTableAndFilter';
import { ProductsOverview } from './partials/ProductsOverview/ProductOverview';

export const PurchaseOrder = () => {
  return (
    <Box>
      <ProductTableAndFilter />
      <ProductsOverview />
    </Box>
  );
};
