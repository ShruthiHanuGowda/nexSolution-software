import { Grid } from '@flyksoft/design';
import { DashboardBestEmployees } from './DashboardBestEmployees';
import { DashboardClientInfo } from './DashboardClientInfo';
import { DashboardClientInfos } from './DashboardClientInfoNew';
import { DashboardTodoList } from './DashboardTodoList';
const MainDashboardScreen = () => {
  return (
    <>
      <Grid
        container
        spacing={2}
        sx={{
          p: { lg: 3, xs: 2 },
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
          {/* <DashboardSalesGraph /> */}
          <DashboardBestEmployees />
        </Grid>
        <Grid item lg={5} xs={12}>
          <DashboardTodoList />
        </Grid>
        <Grid item lg={7} xs={12}>
          <DashboardClientInfos />
        </Grid>
      </Grid>
      {/* <Grid
        item
        lg={5}
        xs={12}
        sx={{
          p: { xs: 2, lg: 3 },
          pl: { xs: 2, lg: 5 },
          pt: { xs: 0, lg: 0 },
          pb: { xs: 4, lg: 3 },
        }}
      >
        <DashboardBestEmployees />
      </Grid> */}
    </>
  );
};

export default MainDashboardScreen;
