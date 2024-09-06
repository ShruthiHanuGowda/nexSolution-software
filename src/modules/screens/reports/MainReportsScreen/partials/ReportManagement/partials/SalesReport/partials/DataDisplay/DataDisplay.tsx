import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { FunctionComponent } from 'react';

import { Body2, Box, Grid, Hidden } from '@flyksoft/design';
import { PieChart } from '@mui/x-charts/PieChart';
import { salesReportApiResponse } from 'apis/Report/ReportApi';
interface Props { }


interface DataDisplayProps {
  datashow: salesReportApiResponse | undefined
}
export const DataDisplay: FunctionComponent<DataDisplayProps> = ({ datashow }) => {
  const theme = useTheme();
  const matches = useMediaQuery('(min-width:670px)');
  const data = [
    { label: 'chash', value: datashow ? datashow.cash : 0 },
    { label: 'giftRedemption', value: datashow ? datashow.giftRedemption : 0 },
    { label: 'creditCard', value: datashow ? datashow.creditCard : 0 },

  ];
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
      direction={matches ? 'row' : 'column'}
    >
      <Grid item xs={2}>
        <Box >

          <PieChart
            series={[
              {
                paddingAngle: 2,
                innerRadius: 30,
                outerRadius: 40,
                data
              },
            ]}
            colors={['#5546A0', '#FFC05B', '#EB5F8C']}
            margin={{ right: 5 }}
            width={100}
            height={100}
            legend={{ hidden: true }}
          />

        </Box>
      </Grid>
      <Grid xs={9} item container direction={'row'}>
        <Grid
          my={1}
          item
          lg={3}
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
                {datashow && datashow.currencyType} {datashow && datashow.paymentTotal}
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
            {datashow && datashow.currencyType} {datashow && datashow.cash}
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
            credit Card
          </Body2>
          <Body2 mx={0.5} fontWeight={600} fontSize={{ lg: 20, xs: 14 }}>
            {datashow && datashow.currencyType} {datashow && datashow.creditCard}
          </Body2>
        </Grid>
        <Hidden lgDown>
          <Grid
            item
            sx={{
              alignContent: 'center',
              justifyContent: matches ? '' : 'center',
            }}
            lg={3}
            xs={12}
          >
            <Body2 fontSize={{ lg: 24, xs: 16 }} fontWeight={600}>
              {datashow && datashow.currencyType} {datashow && datashow.paymentTotal}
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
            gift Redemption
          </Body2>
          <Body2 mx={0.5} fontWeight={600} fontSize={{ lg: 20, xs: 14 }}>
            {datashow && datashow.currencyType} {datashow && datashow.giftRedemption}
          </Body2>
        </Grid>
      </Grid>
    </Grid>
  );
};
