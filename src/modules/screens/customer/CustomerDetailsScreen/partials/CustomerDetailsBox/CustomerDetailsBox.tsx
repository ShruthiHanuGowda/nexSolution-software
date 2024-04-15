import { Box, Grid } from '@flyksoft/design';

import { CustomerDetailsProfile, CustomerTabs } from './partials';

export const CustomerDetailsBox = () => {
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        px: { lg: 3, xs: 3 },
        my: { lg: 1.5, xs: 0 },
      }}
    >
      <Grid
        container
        rowSpacing={{ lg: 0, xs: 1 }}
        columnSpacing={{ xs: 1, sm: 2, md: 5 }}
      >
        <Grid item lg={3.5} xs={12}>
          <CustomerDetailsProfile />
        </Grid>
        <Grid
          sx={{
            borderLeft: {
              lg: '3px solid #E0E0E0',
              xs: 'none',
            },
          }}
          item
          lg={8.5}
          xs={12}
        >
          <CustomerTabs />
        </Grid>
      </Grid>
    </Box>
  );
};
