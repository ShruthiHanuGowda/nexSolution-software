import { Outlet } from 'react-router-dom';

import { CategoryManagement } from './partials/CategoryManagement/CategoryManagement';
export const CategoryScreen = () => {
  return <CategoryManagement outlet={<Outlet />} />;
};
