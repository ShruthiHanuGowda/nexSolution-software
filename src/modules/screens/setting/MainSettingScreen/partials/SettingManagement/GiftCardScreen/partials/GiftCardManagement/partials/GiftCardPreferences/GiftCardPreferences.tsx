import { Body2 } from '@flyksoft/design/components';
import {
  Grid,
  FormControlLabel,
  Switch,
} from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';

export const GiftCardsPreferences = () => {
  const theme = useTheme();

  return (
    <>
      <Grid
        container
        px={3}
        pb={40}
        direction={"column"}
      >
        <Grid item>
          <Body2 mt={4} fontSize={20} fontWeight={600}>
            Preferences
          </Body2>
        </Grid>
        <Grid item mt={4}>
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
              <Body2 fontWeight={600} fontSize={20} mt={2}>
                Gift Card Numbers
              </Body2>
            </Grid>
            <Grid>
              <Body2 fontWeight={500} sx={{ color: '#808080' }} fontSize={15} mt={3}>
                Enable the toggle below to automatically generate a 6 digit number
                when selling gift cards.
              </Body2>
            </Grid>
            <Grid container my={3} gap={2}>
              <FormControlLabel
                value={'hi'}
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                  },
                  marginTop: '20px',
                }}
                control={
                  <Switch
                    checked={true}
                    onChange={() => console.log('hi')}
                  />
                }
                label={'Automatically generate gift card number'}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
