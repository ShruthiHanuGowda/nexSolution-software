import { Box, Grid } from '@flyksoft/design';

import { EmployeeDetailsSection } from './partials';

export const EmployeeDetails = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        py: 3,
        pl: 9,
        pr: 5.5,
      }}
    >
      <Grid container>
        <Grid item lg={12}>
          <EmployeeDetailsSection />
        </Grid>
      </Grid>
    </Box>
  );
};
