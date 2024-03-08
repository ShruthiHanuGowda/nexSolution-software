import { Outlet } from 'react-router-dom';

import { ServiceCategoryManagement } from '../ServiceCategoryManagement/ServiceCategoryManagement';

export const ServiceCategoryScreen = () => {
  return <ServiceCategoryManagement outlet={<Outlet />} />;
};
