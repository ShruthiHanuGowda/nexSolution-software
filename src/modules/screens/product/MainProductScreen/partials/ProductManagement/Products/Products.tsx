import { Box } from '@flyksoft/design';
import { ProductTableAndFilter } from './partials/ProductTableAndFilter/ProductTableAndFilter';
import { ProductsOverview } from './partials/ProductsOverview/ProductOverview';

export const Products = () => {
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
    >
      <ProductTableAndFilter />
      <ProductsOverview />
    </Box>
  );
};
