import useMediaQuery from '@mui/material/useMediaQuery';
import { useNavigate } from 'react-router-dom';

import { Grid } from '@flyksoft/design/components/importer';

import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';

import { AddEditBranch } from './partials/Add/AddEditBranch';

export const AddBranch = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();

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
          xs: 'center',
          lg: 'start',
        },
      }}
    >
      {matches && (
        <Grid item xl={2.5} lg={3} md={3} sx={{   overflow: 'scroll',   height:'calc(100vh - 135px)'}}>
          <BusinessSetupSideBar />
        </Grid>
      )}
      <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12} sx={{   overflow: 'scroll',   height:'calc(100vh - 135px)'}}>
        <AddEditBranch />
      </Grid>
    </Grid>
  );
};
