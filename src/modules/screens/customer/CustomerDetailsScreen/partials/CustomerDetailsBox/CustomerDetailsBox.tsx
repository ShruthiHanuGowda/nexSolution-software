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
        height: "calc(100vh - 135px)",
        overflowY: 'hidden',
      }}
    >
      <Grid
        container
      >
        <Grid item lg={3.5} xs={12} sx={{
          height: "calc(100vh - 135px)",
          overflowY: 'scroll',
          px: 3
        }}>
          <CustomerDetailsProfile />
        </Grid>
        <Grid
          sx={{
            borderLeft: {
              lg: '3px solid #E0E0E0',
              xs: 'none',
            },
            height: "calc(100vh - 135px)",
            overflowY: 'scroll',
          }}
          item
          lg={8.5}
          xs={12}
          px={3}
        >
          <CustomerTabs />
        </Grid>
      </Grid>
    </Box>
  );
};
