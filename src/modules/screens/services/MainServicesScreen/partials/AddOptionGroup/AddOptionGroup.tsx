import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const AddOptionGroup = () => {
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
        height: 'fit-content',
      }}
      direction='column'
    >
      <Grid item>
        <Body2 fontSize={20} fontWeight={600}>
          New Option Group
        </Body2>
      </Grid>
      <Grid item>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Prompt for customers
        </Body2>
        <InputText size='small' placeholder='e.g. Choose your add-ons' />
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 500,
          }}
          mb={1}
        >
          This prompt will be visible to customers in online booking
        </Body2>
      </Grid>
      <Grid item>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Prompt for customers
        </Body2>
        <InputText size='small' placeholder='e.g. Choose your add-ons' />
      </Grid>
    </Grid>
  );
};
