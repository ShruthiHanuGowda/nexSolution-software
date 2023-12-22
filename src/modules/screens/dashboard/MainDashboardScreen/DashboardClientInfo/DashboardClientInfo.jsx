import { Box, useTheme } from '@flyksoft/design';

import { DashboardClientInfoCard } from './partials';

export const DashboardClientInfo = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2.5,
      }}
    >
      <DashboardClientInfoCard
        title='Appointment Booked'
        statistics={[20, 50]}
        chartData={[
          {
            value: 60,
            label: 'A',
            color: theme.palette.secondary.main,
          },
          {
            value: 40,
            label: 'B',
            color: theme.palette.primary.main,
          },
        ]}
      />
      <DashboardClientInfoCard
        title='Online Clients'
        statistics={[10, 105]}
        chartData={[
          {
            value: 10,
            label: 'A',
            color: theme.palette.primary.main,
          },
          {
            value: 90,
            label: 'B',
            color: theme.palette.secondary.main,
          },
        ]}
      />
      <DashboardClientInfoCard
        title='New Clients'
        statistics={[5, 100]}
        chartData={[
          {
            value: 95,
            label: 'A',
            color: theme.palette.secondary.main,
          },
          {
            value: 5,
            label: 'B',
            color: theme.palette.primary.main,
          },
        ]}
      />
    </Box>
  );
};
