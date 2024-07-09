import { useTranslation } from 'react-i18next';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useGetCancellationOptionsQuery } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

import { CalendarAppointmentSidebar } from '../CalendarAppointmentSidebar/CalendarAppointmentSidebar';

import { Late } from './partials/Late/Late';
import { Policy } from './partials/Policy/Policy';
import { Self } from './partials/Selft/Selft';

export const Cancellations = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();

  const {
    data: cancelationPolicies,
    isLoading,
    isSuccess,
  } = useGetCancellationOptionsQuery();

  const { t } = useTranslation();

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <CalendarAppointmentSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} mb={5}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              {t('Cancellations')}
            </Body2>
          </Grid>
          <Policy isLoading={isLoading} poilcy={cancelationPolicies?.policy} />
          <Self
            isLoading={isLoading}
            self={cancelationPolicies?.selfCancellationDuration}
          />
          <Late
            isLoading={isLoading}
            late={cancelationPolicies?.lateCancellationDuration}
          />
        </Grid>
      </Grid>
    </>
  );
};
