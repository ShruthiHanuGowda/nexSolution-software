import { ReactNode } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import ServiceSideBar from '../../ServiceSideBar/ServiceSideBar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { AddService } from '../../AddService/AddService';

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
        justifyContent: {
          xs: 'center', // Set justifyContent to 'center' under 900px
          lg: 'space-between', // Set justifyContent to 'space-between' above 900px
        },
      }}
    >
      {matches && (
        <Grid item xl={2.5} lg={3} md={3}>
          <ServiceSideBar />
        </Grid>
      )}
      <Grid
        item
        xl={9.5}
        lg={8.5}
        md={9}
        sm={12}
        xs={12}
      >
        {props.outlet}
        {/* <AddService /> */}
      </Grid>
    </Grid>
  );
};
