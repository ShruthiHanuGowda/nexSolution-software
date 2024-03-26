import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { CalendarAppointmentSidebar } from '../CalendarAppointmentSidebar/CalendarAppointmentSidebar';
import { useTheme } from '@mui/system';
import { VisiblityHours } from './partials/VisibleHours/VisibleHours';
import { StartOfWeek } from './partials/StartOfWeek/StartOfWeek';
import { Visiblity } from './partials/Visibility/Visiblity';
import { Policy } from './partials/Policy/Policy';
import { Self } from './partials/Selft/Selft';
import { Late } from './partials/Late/Late';

export const Cancellations = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();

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
              Cancellations
            </Body2>
          </Grid>
          <Policy />
          <Self />
          <Late />
        </Grid>
      </Grid>
    </>
  );
};
