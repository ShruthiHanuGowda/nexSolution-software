import { Body2, Box } from '@flyksoft/design';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import { Grid, IconButton, Typography } from '@mui/material';
import { FunctionComponent } from 'react';
import DoughnutChartComponent from '../../../DashboardSalesGraph/DoughnutChartComponent';
import PieChartComponent from '../../../DashboardSalesGraph/PieChartComponent';
import { DashboardClientInfoCardProps } from './DashboardClientInfoCard.types';

export const DashboardClientInfoCard: FunctionComponent<DashboardClientInfoCardProps> = (props) => {
  return (
    <Box
      sx={{
        position: 'relative', // Make this the reference for absolute positioning
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        p: 2,
        pr: '5%',
        height: '100%', // Flexible height to accommodate content
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between', // This ensures that content is spaced out from top to bottom
      }}
    >
      <Body2 sx={{ fontWeight: '600' }}>{props?.title}</Body2>

      {/* Optional subtext */}
      {props?.subText && (
        <Grid item sx={{ marginTop: '1rem' }}>
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{
              fontSize: props?.subTextFontSize,
              color: props?.subTextColor,
              lineHeight: 1.5,
            }}
          >
            {props?.subText}
          </Typography>
        </Grid>
      )}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pt: { lg: 2.5, xs: 1 },
          overflow: 'hidden',
          flexDirection: { xs: 'column', sm: 'row' }, // Stack for small screens, row for larger screens
        }}
      >
        {/* Conditionally render charts based on the title */}
        {props?.title === 'Sales' && <PieChartComponent />}
        {props?.title === 'Visits' && <DoughnutChartComponent />}

        {/* Optional statistics rendering */}
        {/* <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography
            variant="h6"
            sx={{
              color: (theme) => theme.palette.primary.main,
              fontSize: { lg: '32px', xs: '24px' },
              fontWeight: 600,
            }}
          >
            {props?.statistics[0]}
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              color: (theme) => theme.palette.primary.main,
              opacity: 0.6,
            }}
          >
            /
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              color: (theme) => theme.palette.primary.main,
              opacity: 0.6,
              fontSize: { lg: '20px', xs: '16px' },
            }}
          >
            {props?.statistics[1]}
          </Typography>
        </Box> */}
      </Box>

      {/* Analytics Section */}
      <Box
        sx={{
          // position: 'absolute', // Position the Analytics section at the bottom
          bottom: 0, // Stick to the bottom of the card
          left: 0, // Align to the left
          right: 0, // Ensure it stretches full width
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          // pt: 0,
          pl: 1,
          // mb: 1
          // p: 2, // Padding for spacing
          // backgroundColor: (theme) => theme.palette.background.paper, // Optional: To give it a background if needed
          // borderTop: (theme) => `1px solid ${theme.palette.grey[300]}`, // Optional: Border at the top
        }}
      >
        <IconButton sx={{ mr: 1 }}>
          <ShowChartIcon sx={{ fontSize: 15 }} />
        </IconButton>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            color: "#29ABE2",
            fontSize: '12px', // Adjust font size for better fit
          }}
        >
          Analytics
        </Typography>
      </Box>
    </Box>
  );
};
