import { useTranslation } from 'react-i18next';

import { Grid, useTheme } from '@flyksoft/design';

import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { usedailyInformation } from 'apis/Dashboard/useDashboard';
import { DashboardClientInfoCard } from './partials';

export const DashboardClientInfo = () => {
  const theme = useTheme();
  const { data, isLoading } = usedailyInformation()

  if (isLoading) {
    return <Loading></Loading>
  }
  return (
    <Grid container spacing={2.5}>
      {data && <>
        <Grid item lg={4} xs={12}>

          <DashboardClientInfoCard
            title='Appointment Booked'
            statistics={[data?.appointmentsCompleted.completed, data?.appointmentsCompleted.total]}
            chartData={[
              {
                value: data?.appointmentsCompleted.completed,
                label: 'A',
                color: theme.palette.secondary.main,
              },
              {
                value: data?.appointmentsCompleted.total,
                label: 'B',
                color: theme.palette.primary.main,
              },
            ]}
          />
        </Grid>
        <Grid item lg={4} xs={12}>
          <DashboardClientInfoCard
            title='Online Clients'
            statistics={[data.onlineCustomers.online, data.onlineCustomers.total]}
            chartData={[
              {
                value: data.onlineCustomers.online,
                label: 'A',
                color: theme.palette.primary.main,
              },
              {
                value: data.onlineCustomers.total,
                label: 'B',
                color: theme.palette.secondary.main,
              },
            ]}
          />
        </Grid>
        <Grid item lg={4} xs={12}>
          <DashboardClientInfoCard
            title='New Clients'
            statistics={[data.newCustomers.new, data.newCustomers.total]}
            chartData={[
              {
                value: data.newCustomers.new,
                label: 'A',
                color: theme.palette.secondary.main,
              },
              {
                value: data.newCustomers.total,
                label: 'B',
                color: theme.palette.primary.main,
              },
            ]}
          />
        </Grid></>}
    </Grid>
  );
};
