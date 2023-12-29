import { Box, Grid } from '@flyksoft/design';

import { EmployeeDetails } from './partials/EmployeeDetails';
import { EmployeeHeader, EmployeeManegmentSideBar } from './partials';

export const EmployeeManegment = () => {
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        display: 'flex',
        flexDirection: 'column',
        mb: 3,
      }}
    >
      <Grid container spacing={2}>
        <Grid item lg={3}>
          <EmployeeManegmentSideBar />
        </Grid>

        <Grid
          item
          lg={9}
          sx={{ borderLeft: (theme) => `2px solid ${theme.palette.grey[300]}` }}
        >
          <Grid container>
            <Grid item lg={12}>
              <EmployeeHeader
                name='Guy Webb'
                time='Employee since November 05'
              />
            </Grid>
            <Grid item lg={12}>
              <EmployeeDetails />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};
