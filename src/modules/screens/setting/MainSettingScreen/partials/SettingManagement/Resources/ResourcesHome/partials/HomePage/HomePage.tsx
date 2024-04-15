import { Grid } from '@flyksoft/design/components/importer';
import { Body1, Body2 } from '@flyksoft/design/components';

export const HomePage = () => {
  return (
    <Grid container p={4}>
      <Grid item lg={12}>
        <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
          Manage Your Resources
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2
          fontSize={16}
          fontWeight={600}
          sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
        >
          Create and manage rooms, equipment, or other types of
          resources. Start by creating a resource group.
        </Body2>
      </Grid>
    </Grid>
  );
};
