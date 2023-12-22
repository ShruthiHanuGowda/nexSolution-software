import { Box } from '@flyksoft/design';

import { DashboardClientInfo } from './DashboardClientInfo';
import { DashboardSalesGraph } from './DashboardSalesGraph';
import { DashboardTodoList } from './DashboardTodoList';

const MainDashboardScreen = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        p: 3,
        pl: 5,
        gap: 5,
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
      <DashboardTodoList />
    </Box>
  );
};

export default MainDashboardScreen;
