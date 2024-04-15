import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

export const EmployeeHome = () => {
  return (
    <Grid container p={4} ml={3}>
      <Grid item lg={12}>
        <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
          Manage Your Employees
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2
          fontSize={16}
          fontWeight={600}
          sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
        >
          You can create new employee or change the deatails, Service and work
          hours of existing employees.
        </Body2>
      </Grid>
    </Grid>
  );
};
