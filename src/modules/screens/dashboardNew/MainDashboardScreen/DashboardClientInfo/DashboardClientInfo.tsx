import { AppContext } from '@flyksoft/app/App';
import { Grid, useTheme } from '@flyksoft/design';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { useGetDailyInformation } from 'apis/Dashboard/DashboardApi';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { DashboardClientInfoCard } from './partials';

export const DashboardClientInfo = () => {
  const theme = useTheme();
  const { data, isLoading } = useGetDailyInformation();
  const { t } = useTranslation();
  const { showDashboardSale, setshowDashboardSale }: any = useContext(AppContext);

  if (isLoading) {
    return <Loading></Loading>;
  }
  return (
    <Grid container spacing={2}>
      {data && (
        <>
          <Grid item lg={5} xs={12}>
            {/* <DashboardSalesGraph /> */}
            <DashboardClientInfoCard
              title={t('Sales')}
              subText={showDashboardSale?.salesAmount}
              subTextFontSize="h6"
              subTextColor="primary"
              statistics={[
                data?.appointmentsCompleted.completed,
                data?.appointmentsCompleted.total,
              ]}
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
          <Grid item lg={7} xs={12}>
            <DashboardClientInfoCard
              title={t('Visits')}
              subText={t("100 Appointment")}
              subTextFontSize="h6"
              subTextColor="primary"
              statistics={[
                data.onlineCustomers.online,
                data.onlineCustomers.total,
              ]}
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
          {/* <Grid item lg={4} xs={12}>
            <DashboardClientInfoCard
              title={t('Appointment Booked')}
              statistics={[
                data?.appointmentsCompleted.completed,
                data?.appointmentsCompleted.total,
              ]}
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
              title={t('Online Clients')}
              statistics={[
                data.onlineCustomers.online,
                data.onlineCustomers.total,
              ]}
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
              title={t('New Clients')}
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
          </Grid> */}
        </>
      )}
    </Grid>
  );
};
