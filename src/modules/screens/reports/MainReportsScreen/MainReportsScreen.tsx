import { Outlet } from 'react-router-dom';
import { ReportManegement } from './partials/ReportManagement/ReportManagement';
const MainReportsScreen = () => {
  return (
    <ReportManegement outlet={<Outlet />} />
  );
};

export default MainReportsScreen;
