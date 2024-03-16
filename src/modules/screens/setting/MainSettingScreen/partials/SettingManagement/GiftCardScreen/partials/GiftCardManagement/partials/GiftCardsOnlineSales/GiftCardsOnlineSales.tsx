import { Body2 } from '@flyksoft/design/components';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import RadioGroup from '@mui/material/RadioGroup';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { useTheme } from '@mui/system';
import { Link } from 'react-router-dom';
export const GiftCArdsOnlineSales = () => {
  const theme = useTheme();
  return (
    <>
      <Grid
        container
        p={3}
        direction={"column"}
      >
        <Grid item>
          <Body2 fontSize={20} fontWeight={600} >
            Online Sales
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
                Enable Online Sales
              </Body2>
            </Grid>
            <Grid>
              <Body2 fontWeight={600} sx={{ color: '#808080' }} fontSize={15} mt={3}>
                Allow customers to purchase gift cards through a direct link, embedded
                on your website, or through online booking (if enabled).
              </Body2>
            </Grid>
            <Grid item>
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
                label={'Enabled'}
              />
            </Grid>
            <Grid item mt={2}>
              <Body2 sx={{
                color: '#808080'
              }}
                mb={1}
              >
                Gift Cards link for sharing
              </Body2>
              <Link style={{ color: 'black', fontSize: 15, fontFamily: 500, marginTop: '1rem' }} to="http://customers.flyksoft.com/gift-cards/897beauty" target="_blank" >
                http://customers.flyksoft.com/gift-cards/897beauty
              </Link>
            </Grid>
            <Grid item mt={3}>
              <Box sx={{
                backgroundColor: '#F0F0F0',
                borderRadius: (theme: any) => theme.spacing(1),
                borderBottomRightRadius: 0,
                borderBottomLeftRadius: 0,
              }} p={2} >
                <Body2 fontSize={14} fontWeight={600}>
                  Flyksoft Pay account required
                </Body2>
              </Box>
              <Box sx={{
                borderRadius: (theme: any) => theme.spacing(1),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                borderTopRightRadius: 0,
                borderTopLeftRadius: 0,
              }} p={2} >
                <Body2 fontSize={14} fontWeight={600}>
                  A Flyksoft pay account is required to use Online Gift Cards.
                </Body2>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid >
    </>
  );
};
