import { Box } from '@flyksoft/design/components/importer';
import { ServiceCategoryManagement } from '../ServiceCategoryManagement/ServiceCategoryManagement';
import { Outlet } from 'react-router-dom';

export const ServiceCategoryScreen = () => {
  return (
    <Box>
      <ServiceCategoryManagement outlet={<Outlet />} />
    </Box>
  );
};
