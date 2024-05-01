import { Outlet } from 'react-router-dom';

import { Box } from '@flyksoft/design';

import { ReportManegement } from './partials/ReportManagement/ReportManagement';
const MainReportsScreen = () => {
  return (
    <Box mx={2} my={2}>
      <ReportManegement outlet={<Outlet />} />
    </Box>
  );
};

export default MainReportsScreen;
