import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { FunctionComponent } from 'react';

import { Body2, Box, Grid, Hidden } from '@flyksoft/design';
import CustomePieChart from '@flyksoft/modules/Components/PieChart/PieChart';

interface Props {}

export const DataDisplay: FunctionComponent<Props> = (props) => {
  const theme = useTheme();
  const matches = useMediaQuery('(min-width:670px)');

  return (
    <Grid
      container
      p={2}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '100%',
      }}
      mb={2}
      gap={2}
      direction={matches? 'row': 'column'}
    >
      <Grid item xs={3}>
        <CustomePieChart />
      </Grid>
      <Grid xs={8} item container direction={'row'}>
        <Grid
          my={1}
          item
          lg={4}
          xs={12}
          sx={{
            alignContent: 'center',
            justifyContent: matches ? '' : 'center',
          }}
        >
          <Body2
            sx={{ color: '#808080', display: 'flex' }}
            fontSize={{ lg: 16, xs: 12 }}
            fontWeight={600}
          >
            Total
            <Hidden lgUp>
              <Body2 fontSize={{ lg: 24, xs: 16 }} fontWeight={600}>
                AED 0.00
              </Body2>
            </Hidden>
          </Body2>
        </Grid>
        <Grid
          item
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: matches ? '' : 'center',
          }}
          lg={4}
          my={1}
          xs={12}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              backgroundColor: '#5546A0',
              borderRadius: '5px',
            }}
          ></Box>
          <Body2
            mx={0.5}
            sx={{ color: '#808080' }}
            fontSize={{ lg: 14, xs: 10 }}
          >
            Cash
          </Body2>
          <Body2 mx={0.5} fontWeight={600} fontSize={{ lg: 20, xs: 14 }}>
            AED 0.00
          </Body2>
        </Grid>
        <Grid
          item
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: matches ? '' : 'center',
          }}
          lg={4}
          my={1}
          xs={12}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              backgroundColor: '#EB5F8C',
              borderRadius: '5px',
            }}
          ></Box>
          <Body2
            mx={0.5}
            sx={{ color: '#808080' }}
            fontSize={{ lg: 14, xs: 10 }}
          >
            Cheque
          </Body2>
          <Body2 mx={0.5} fontWeight={600} fontSize={{ lg: 20, xs: 14 }}>
            AED 0.00
          </Body2>
        </Grid>
        <Hidden lgDown>
          <Grid
            item
            sx={{
              alignContent: 'center',
              justifyContent: matches ? '' : 'center',
            }}
            lg={4}
            xs={12}
          >
            <Body2 fontSize={{ lg: 24, xs: 16 }} fontWeight={600}>
              AED 0.00
            </Body2>
          </Grid>
        </Hidden>
        <Grid
          item
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: matches ? '' : 'center',
          }}
          my={1}
          xs={12}
          lg={4}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              backgroundColor: '#FFC05B',
              borderRadius: '5px',
            }}
          ></Box>
          <Body2
            mx={0.5}
            sx={{ color: '#808080' }}
            fontSize={{ lg: 14, xs: 10 }}
          >
            Credit card
          </Body2>
          <Body2 mx={0.5} fontWeight={600} fontSize={{ lg: 20, xs: 14 }}>
            AED 0.00
          </Body2>
        </Grid>
      </Grid>
    </Grid>
  );
};
