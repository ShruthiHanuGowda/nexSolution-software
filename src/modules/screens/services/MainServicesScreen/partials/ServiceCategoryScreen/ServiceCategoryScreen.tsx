import { Outlet } from 'react-router-dom';

import { ServiceCategoryManagement } from '../ServiceCategoryManagement/ServiceCategoryManagement';

const ServiceCategoryScreen = () => {
  return <ServiceCategoryManagement outlet={<Outlet />} />;
};

export default ServiceCategoryScreen;
