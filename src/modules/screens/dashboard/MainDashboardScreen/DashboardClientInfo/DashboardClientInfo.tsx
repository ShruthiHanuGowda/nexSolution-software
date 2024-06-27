import { useTranslation } from 'react-i18next';

import { Grid, useTheme } from '@flyksoft/design';

import { DashboardClientInfoCard } from './partials';

export const DashboardClientInfo = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Grid container spacing={2.5}>
      <Grid item lg={4} xs={12}>
        <DashboardClientInfoCard
          title={t('Appointment Booked')}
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
      </Grid>
      <Grid item lg={4} xs={12}>
        <DashboardClientInfoCard
          title={t('Online Clients')}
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
      </Grid>
      <Grid item lg={4} xs={12}>
        <DashboardClientInfoCard
          title={t('New Clients')}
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
      </Grid>
    </Grid>
  );
};
