import { Outlet } from 'react-router-dom';

import { CategoryManagement } from './partials/CategoryManagement/CategoryManagement';
 const CategoryScreen = () => {
  return <CategoryManagement outlet={<Outlet />} />;
};
export default CategoryScreen;