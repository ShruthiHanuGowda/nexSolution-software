import { Grid } from '@flyksoft/design';

import { DashboardBestEmployees } from './DashboardBestEmployees';
import { DashboardClientInfo } from './DashboardClientInfo';
import { DashboardSalesGraph } from './DashboardSalesGraph';
import { DashboardTodoList } from './DashboardTodoList';

const MainDashboardScreen = () => {
  return (
    <>
      <Grid
        container
        spacing={5}
        sx={{
          p: { lg: 3, xs: 1 },
          pl: { lg: 5, xs: 2 },
        }}
      >
        <Grid
          item
          lg={7}
          xs={12}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <DashboardClientInfo />
          <DashboardSalesGraph />
        </Grid>
        <Grid item lg={5} xs={12}>
          <DashboardTodoList />
        </Grid>
      </Grid>
      <Grid
        item
        lg={5}
        xs={12}
        sx={{
          p: { lg: 3, xs: 1 },
          pl: { lg: 5, xs: 2 },
          pt: 0,
        }}
      >
        <DashboardBestEmployees />
      </Grid>
    </>
  );
};

export default MainDashboardScreen;
