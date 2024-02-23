import { Grid } from '@flyksoft/design/components/importer';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';

export const MembershipHome = () => {
  return (
    <Grid container p={4}>
      <Grid item lg={12}>
        <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
          Manage Membership
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2
          fontSize={16}
          fontWeight={600}
          sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
        >
          Memberships, also known as subscriptions, allow you to generate
          recurring revenue with automatic monthly billing for set services.
        </Body2>
      </Grid>
    </Grid>
  );
};
