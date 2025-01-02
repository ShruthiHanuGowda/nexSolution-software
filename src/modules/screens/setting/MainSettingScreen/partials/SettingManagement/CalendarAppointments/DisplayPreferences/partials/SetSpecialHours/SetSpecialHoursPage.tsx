import useMediaQuery from '@mui/material/useMediaQuery';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { CalendarAppointmentSidebar } from '../../../CalendarAppointmentSidebar/CalendarAppointmentSidebar';
import { SetSpecialHours } from './SetSpecialHours';

const SetSpecialHoursPage = () => {
  const matches = useMediaQuery('(min-width:900px)');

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
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              Display Preferences
            </Body2>
          </Grid>
          <SetSpecialHours />
        </Grid>
      </Grid>
    </>
  );
};

export default SetSpecialHoursPage;