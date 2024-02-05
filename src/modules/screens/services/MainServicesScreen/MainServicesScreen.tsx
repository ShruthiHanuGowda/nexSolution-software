import { Box, Grid } from '@flyksoft/design/components/importer';
import { Outlet } from 'react-router-dom';
import { ServiceManagement } from './partials/ServiceManagement/ServiceManagement';

const MainServicesScreen = () => {
  return (
    <Box>
      <ServiceManagement outlet={<Outlet />} />
    </Box>
  );
};

export default MainServicesScreen;
