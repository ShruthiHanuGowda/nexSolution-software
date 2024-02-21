import { Box } from '@flyksoft/design';
import { ProductListTableAndFilter } from './partials/ProductListTableAndFilter/ProductListTableAndFilter';
import { ProductListOverview } from './partials/ProductListOverview/ProductListOverview';

export const ProductList = () => {
  return (
    <Box>
      <ProductListTableAndFilter />
      <ProductListOverview />
    </Box>
  );
};
