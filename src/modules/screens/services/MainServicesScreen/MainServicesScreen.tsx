import { Outlet } from 'react-router-dom';

import { ServiceManagement } from './partials/ServiceManagement/ServiceManagement';

const MainServicesScreen = () => {
  return <ServiceManagement outlet={<Outlet />} />;
};

export default MainServicesScreen;
