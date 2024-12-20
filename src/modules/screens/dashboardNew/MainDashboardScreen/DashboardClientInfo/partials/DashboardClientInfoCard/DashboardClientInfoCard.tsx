import { Body2, Box } from '@flyksoft/design';
import { Grid, Typography } from '@mui/material';
import { FunctionComponent } from 'react';
import DoughnutChartComponent from '../../../DashboardSalesGraph/DoughnutChartComponent';
import PieChartComponent from '../../../DashboardSalesGraph/PieChartComponent';
import { DashboardClientInfoCardProps } from './DashboardClientInfoCard.types';

export const DashboardClientInfoCard: FunctionComponent<
  DashboardClientInfoCardProps
> = (props) => {
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        p: 2,
        pr: '5%',
      }}
    >
      <Body2 sx={{ fontWeight: '600' }}>{props?.title}</Body2>
      {
        props?.subText && (<Grid item sx={{ marginTop: '1rem' }}>
          <Typography variant="body2" color="textSecondary" sx={{ fontsize: props?.subTextFontSize, color: props?.subTextColor }}>
            {props?.subText}
          </Typography>
        </Grid>)
      }
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pt: { lg: 2.5, xs: 1 },
          overflow: 'hidden',
        }}
      >
        {props?.title === 'Sales' && (
          <PieChartComponent />
        )}
        {props?.title === 'Visits' && (
          <DoughnutChartComponent />
        )}
        {/* <Box sx={{ display: 'flex', alignItems: 'baseline' }}>
          <H3
            sx={{
              color: (theme) => theme.palette.primary.main,
              fontSize: {
                lg: '32px',
                xs: '24px',
              },
            }}
          >
            {props?.statistics[0]}
          </H3>
          <Subtitle2
            sx={{ color: (theme) => theme.palette.primary.main, opacity: 0.6 }}
          >
            /
          </Subtitle2>
          <Subtitle2
            sx={{
              color: (theme) => theme.palette.primary.main,
              opacity: 0.6,
              fontSize: {
                lg: '20px',
                xs: '16px',
              },
            }}
          >
            {props?.statistics[1]}
          </Subtitle2>
        </Box> */}
        {/* <Box
          sx={{
            height: '54px',
            width: '54px',
            bottom: '36px',
            position: 'relative',
            right: ' 7px',
          }}
        >
          <PieChart
            series={[
              {
                data: props?.chartData,
                innerRadius: 20,
              },
            ]}
            height={120}
            width={160}
          ></PieChart>
        </Box> */}
      </Box>
    </Box>
  );
};
