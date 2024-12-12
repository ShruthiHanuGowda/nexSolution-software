import { Box, Grid } from '@flyksoft/design';
import useMediaQuery from '@mui/material/useMediaQuery';
import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ReportSideBar } from '../ReportSidebar/ReportSidebar';

export const ReportManegement = (props: { outlet: ReactNode }) => {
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
        mb: 3,
        overflow: 'hidden',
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
            maxHeight: '100vh',
            overflowY: 'auto',
            overflow: 'scroll',
            border: '0',
          }}
          item
          lg={2.5}
          xs={12}
        >
          <ReportSideBar />
        </Grid>
        <Grid item lg={9.5} sm={12} xs={12}>
          {props.outlet}
        </Grid>
      </Grid>
    </Box>
  );
};
