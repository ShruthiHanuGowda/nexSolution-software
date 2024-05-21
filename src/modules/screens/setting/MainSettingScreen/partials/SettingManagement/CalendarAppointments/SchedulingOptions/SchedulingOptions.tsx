import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useEditBusinessCalendarTimeSize, useGetSchedilingOptionsQuery } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

import { CalendarAppointmentSidebar } from '../CalendarAppointmentSidebar/CalendarAppointmentSidebar';

import { AppointmentIncreament } from './partial/AppointmentIncreament/AppointmentIncreament';
import { BufferTime } from './partial/BufferTime/BufferTime';
import { PFTime } from './partial/PFTime/PFTime';
export const SchedulingOptions = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const {
    data: schedulingOptions,
    isLoading,
    isError,
  } = useGetSchedilingOptionsQuery();
  console.log('schedulingOptions: ', schedulingOptions);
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
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} mb={4}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              Scheduling Options
            </Body2>
          </Grid>
          <AppointmentIncreament
            isLoading={isLoading}
            calendarTimeSize={schedulingOptions?.calendarTimeSize}
          />
          <BufferTime
            isLoading={isLoading}
            bufferTime={schedulingOptions?.bufferTime}
          />
          <PFTime
            isLoading={isLoading}
            processingAndFinishingTime={
              schedulingOptions?.processingAndFinishingTime
            }
          />
        </Grid>
      </Grid>
    </>
  );
};
