import { Box } from '@flyksoft/design';

import { DashboardClientInfo } from './DashboardClientInfo';
import { DashboardSalesGraph } from './DashboardSalesGraph';

const MainDashboardScreen = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        p: 3,
        pl: 5,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <DashboardClientInfo />
        <DashboardSalesGraph />
      </Box>
    </Box>
  );
};

export default MainDashboardScreen;
