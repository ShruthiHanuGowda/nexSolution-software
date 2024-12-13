import { Grid } from '@flyksoft/design';
import { ReactNode } from 'react';
import { ReportSideBar } from '../ReportSidebar/ReportSidebar';

export const ReportManegement = (props: { outlet: ReactNode }) => {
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
      <Grid item xl={2.5} lg={3} md={3}>
        <ReportSideBar />
      </Grid>
      <Grid item lg={9.5} sm={12} xs={12}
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
