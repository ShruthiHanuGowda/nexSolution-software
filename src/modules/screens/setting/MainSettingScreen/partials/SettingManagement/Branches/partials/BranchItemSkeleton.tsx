import { Fragment, FunctionComponent } from 'react';
import { Skeleton, useTheme } from '@mui/material';

import { Grid } from '@flyksoft/design/components/importer';

import BranchDataRow from './branch-item/BranchDataRow';

const BranchItemSkeleton: FunctionComponent = () => {
  const theme = useTheme();

  return (
    <Grid item>
      <Grid
        container
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          border: (theme) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme) => theme.palette.background.paper,
          width: '550px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
        mt={4}
        mb={2}
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Skeleton variant='rounded' width='40px' />
          <Skeleton variant='rounded' height='41px' width='87px' />
        </Grid>
        <Fragment>
          <BranchDataRow title='Address' isLoading />
          <BranchDataRow title='Email' isLoading />
          <BranchDataRow title='Phone Number' isLoading />
          <BranchDataRow title='Service tax rate' isLoading />
          <BranchDataRow title='Product tax rate' isLoading />
        </Fragment>
      </Grid>
    </Grid>
  );
};

export default BranchItemSkeleton;
