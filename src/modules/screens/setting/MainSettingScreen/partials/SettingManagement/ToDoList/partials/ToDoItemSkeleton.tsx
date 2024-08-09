import { FunctionComponent } from 'react';
import { Skeleton, useTheme } from '@mui/material';

import { Grid } from '@flyksoft/design/components/importer';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';

const ToDoItemSkeleton: FunctionComponent = () => {
  const theme = useTheme();
  return (
    <Grid
      container
      p={2}
 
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
    >
      <Grid item      lg={8}>
      <Grid
        item
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <Skeleton variant='text' width={200} height={20} />
      </Grid>
      <Grid item>
        <Skeleton variant='text' width={80} height={15} />
      </Grid>
      <Grid item>
        <Skeleton variant='text' width={100} height={15} />
      </Grid>
      </Grid>
    </Grid>
  );
};

export default ToDoItemSkeleton;
