import { Grid } from '@flyksoft/design/components/importer';

import SideBarSectionsArray from './SideBarSectionsArray';
const ServiceSideBar = () => {
  return (
    <Grid
      container
      spacing={4}
      sx={{
        background: (theme) => theme.palette.background.paper,
        border: (theme) => `2px solid ${theme.palette.grey[300]}`,
        height: 'calc(100vh - 130px)',
        overflow:"hidden",
        borderTop: 'none',
        marginLeft:0,
        display: "flex",
        flexDirection: "column",
        alignItems: "start",
      }}
      mt={0}
      direction='column'

    >
      <SideBarSectionsArray />
    </Grid>
  );
};

export default ServiceSideBar;
