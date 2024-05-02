import { FunctionComponent } from 'react';
import { useTheme } from '@mui/system';

import { Body2, Box, Grid } from '@flyksoft/design';
import CustomePieChart from '@flyksoft/modules/Components/PieChart/PieChart';
interface Props {}

export const DataDisplay: FunctionComponent<Props> = (props) => {
  const theme = useTheme();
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
      direction={'row'}
    >
      <Grid item xs={3}>
        <CustomePieChart />
      </Grid>
      <Grid xs={8} item container direction={'row'}>
        <Grid my={1} item lg={4} sx={{ alignContent: 'center' }}>
          <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
            Total
          </Body2>
        </Grid>
        <Grid
          item
          sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
          lg={4}
          my={1}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              backgroundColor: '#5546A0',
              borderRadius: '5px',
            }}
          ></Box>
          <Body2 mx={0.5} sx={{ color: '#808080' }} fontSize={14}>
            Cash
          </Body2>
          <Body2 mx={0.5} fontWeight={600} fontSize={20}>
            AED 0.00
          </Body2>
        </Grid>
        <Grid
          item
          sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
          lg={4}
          my={1}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              backgroundColor: '#EB5F8C',
              borderRadius: '5px',
            }}
          ></Box>
          <Body2 mx={0.5} sx={{ color: '#808080' }} fontSize={14}>
            Cheque
          </Body2>
          <Body2 mx={0.5} fontWeight={600} fontSize={20}>
            AED 0.00
          </Body2>
        </Grid>
        <Grid item sx={{ alignContent: 'center' }} lg={4}>
          <Body2 fontSize={24} fontWeight={600}>
            AED 0.00
          </Body2>
        </Grid>
        <Grid
          item
          sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
          my={1}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              backgroundColor: '#FFC05B',
              borderRadius: '5px',
            }}
          ></Box>
          <Body2 mx={0.5} sx={{ color: '#808080' }} fontSize={14}>
            Credit card
          </Body2>
          <Body2 mx={0.5} fontWeight={600} fontSize={20}>
            AED 0.00
          </Body2>
        </Grid>
      </Grid>
    </Grid>
  );
};
