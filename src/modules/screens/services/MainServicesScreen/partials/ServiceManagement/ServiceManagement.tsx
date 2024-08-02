import useMediaQuery from '@mui/material/useMediaQuery';
import { ReactNode } from 'react';

import { Grid } from '@flyksoft/design/components/importer';

import ServiceSideBar from '../ServiceSideBar/ServiceSideBar';

export const ServiceManagement = (props: { outlet: ReactNode }) => {
  const matches = useMediaQuery('(min-width:900px)');

  return (
    <Grid
      container
      sx={{
        border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
        borderRadius: (theme: any) => theme.spacing(4.5),
        boxShadow: (theme: any) => theme.shadows[11],
        backgroundColor: (theme: any) => theme.palette.grey[100],
        overflow: 'hidden',
        mr: { lg: 3, xs: 2 },
        ml: { lg: 3, xs: 2 },
        width: 'auto',
        height: "calc(100vh - 130px)",
        justifyContent: {
          xs: 'center',
          lg: 'space-between',
        },
      }}
    >
      {matches && (
        <Grid item xl={2.5} lg={3} md={3}>
          <ServiceSideBar />
        </Grid>
      )}
      <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12}
      sx={{
        overflowY: "scroll",
        height: 'calc(100vh - 135px)',
      }}
      >
        {props.outlet}
      </Grid>
    </Grid>
  );
};
