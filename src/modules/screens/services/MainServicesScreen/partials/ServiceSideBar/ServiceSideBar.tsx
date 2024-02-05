import { Grid } from '@flyksoft/design/components/importer';
import SideBarSectionsArray from './SideBarSectionsArray';

const ServiceSideBar = (props: any) => {
  return (
    <Grid
      container
      spacing={4}
      sx={{
        background: (theme) => theme.palette.background.paper,
        border: (theme) => `2px solid ${theme.palette.grey[300]}`,
        height: '100%',
        borderTop: 'none',
      }}
      mt={0}
      p={1}
      direction='column'
    >
      <SideBarSectionsArray />
    </Grid>
  );
};

export default ServiceSideBar;
