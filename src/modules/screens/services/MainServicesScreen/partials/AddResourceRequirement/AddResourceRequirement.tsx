import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';

export const AddResourceRequirement = () => {
  const theme = useTheme();

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
        height : 'fit-content'
      }}
      direction='column'
    >
      <Grid item>
        <Body2 fontWeight={600} fontSize={20} mt={2}>Add required resources</Body2>
      </Grid>
      <Grid>
        <Body2 fontWeight={600} sx={{color : "#808080"}} fontSize={15} mt={3}>
          If this service requires resources, add them here. Start by selecting
          the group and limit it further to specific resources if needed.
        </Body2>
      </Grid>
      <Grid item>
        <Body2 fontWeight={600} fontSize={15} mt={3} mb={2}>No resource groups are available to add to this service.</Body2>
      </Grid>
    </Grid>
  );
};
