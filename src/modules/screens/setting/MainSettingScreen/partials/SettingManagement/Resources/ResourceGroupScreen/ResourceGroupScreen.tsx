import { Box, Grid } from '@flyksoft/design/components/importer';
import { Outlet } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { ResourcesSideBar } from '../ResourcesSidebar/ResourcesSidebar';
import { ResourceGroupManagement } from './partials/ResourceGroupManagement/ResourceGroupManagement';

const ResourceGroupScreen = () => {
  const matches = useMediaQuery('(min-width:900px)');

  return (
    <>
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
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <ResourcesSideBar />
          </Grid>
        )}
        <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12}>
          <Box>
            <ResourceGroupManagement outlet={<Outlet />} />
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default ResourceGroupScreen;