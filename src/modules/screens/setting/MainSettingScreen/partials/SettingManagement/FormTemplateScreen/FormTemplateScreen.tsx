import { Box, Grid } from '@flyksoft/design/components/importer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Outlet } from 'react-router-dom';
import { FormTemplateSideBar } from '../FormTemplateSideBar/FormTemplateSideBar';
import { FormTemplateManagement } from './partials/FormTemplateManagement/FormTemplateManagement';

const FormTemplateScreen = () => {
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
            <FormTemplateSideBar />
          </Grid>
        )}
        <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12}>
          <Box>
            <FormTemplateManagement outlet={<Outlet />} />
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default FormTemplateScreen;