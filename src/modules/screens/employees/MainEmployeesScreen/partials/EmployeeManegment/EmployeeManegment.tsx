import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';

import { Box, Grid } from '@flyksoft/design';

import { EmployeeList } from './partials';
import { useAddEmployee } from 'apis/Employee/EmployeeApis';


export const EmployeeManegment = (props: { outlet: ReactNode }) => {
  const { addEmployee, isSuccess, data } = useAddEmployee();
  console.log("dataaa", data)
  const matches = useMediaQuery('(max-width:450px)');
  const location = useLocation();
  const { pathname } = location;
  const isEmployeeInfo =
    pathname.includes('/info') || pathname.includes('/employees/add');
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        display: 'flex',
        flexDirection: 'column',
        height:'calc(100vh - 135px)'
      }}
    >
      <Grid
        container
        sx={{ flexDirection: { lg: 'row', xs: 'column-reverse' } }}
      >
        <Grid
          sx={{
            background: (theme) => theme.palette.background.paper,
            display: isEmployeeInfo && matches ? 'none' : '',
          }}
          item
          lg={3.5}
          xs={12}
        >
          <EmployeeList />
        </Grid>
        <Grid item lg={8.5} sm={12} xs={12} sx={{   overflow: 'scroll',   height:'calc(100vh - 135px)'}}>
          {props.outlet}
        </Grid>
      </Grid>
    </Box>
  );
};
