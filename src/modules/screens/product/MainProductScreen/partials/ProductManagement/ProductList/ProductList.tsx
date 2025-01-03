import { Box } from '@flyksoft/design';

import { ProductListOverview } from './partials/ProductListOverview/ProductListOverview';
import { ProductListTableAndFilter } from './partials/ProductListTableAndFilter/ProductListTableAndFilter';

const ProductList = () => {
  return (
    <Box
      width={"100%"}
    >
      <ProductListTableAndFilter />
      <ProductListOverview />
    </Box>
  );
};
export default ProductList;