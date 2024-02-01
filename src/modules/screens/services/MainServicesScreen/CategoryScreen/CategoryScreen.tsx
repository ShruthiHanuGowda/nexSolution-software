import { Box, Grid } from '@flyksoft/design/components/importer';
import { Outlet } from 'react-router-dom';
import { CategoryManagement } from '../partials/CategoryManagement/CategoryManagement';
export const CategoryScreen = () => {
  return (
    <Box>
      <CategoryManagement outlet={<Outlet />} />
    </Box>
  );
};
