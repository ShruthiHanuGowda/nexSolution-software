import { Box } from '@flyksoft/design';
import { ProductManagement } from './partials/ProductManagement/ProductManagement';
import { Outlet } from 'react-router-dom';

const MainProductScreen = () => {
  return (
    <Box>
      <ProductManagement outlet={<Outlet />} />
    </Box>
  );
};

export default MainProductScreen;
