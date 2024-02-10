import { Grid } from '@flyksoft/design';

import { DashboardBestEmployees } from './DashboardBestEmployees';
import { DashboardClientInfo } from './DashboardClientInfo';
import { DashboardSalesGraph } from './DashboardSalesGraph';
import { DashboardTodoList } from './DashboardTodoList';

import { useLoginMutation } from 'apis/Login/LoginApi';
import { useEffect } from 'react';
import { setUser } from 'reducers/loginReducer';
import { useDispatch } from 'react-redux';
const MainDashboardScreen = () => {
  const [loginHandler] = useLoginMutation();
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchData = async () => {
      const max = 1000000;
      const randomInteger = Math.floor(Math.random() * max);
      const result = await loginHandler({
        username: 'test',
        password: '12345',
        device: randomInteger,
      }).unwrap();
      console.log('resres: ', result);
      dispatch(setUser(result));
    };
    fetchData();
  }, []);
  return (
    <>
      <Grid
        container
        spacing={5}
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
          p: { xs: 2, lg: 3 },
          pl: { xs: 2, lg: 5 },
          pt: { xs: 0, lg: 0 },
          pb: { xs: 4, lg: 3 },
        }}
      >
        <DashboardBestEmployees />
      </Grid>
    </>
  );
};

export default MainDashboardScreen;
