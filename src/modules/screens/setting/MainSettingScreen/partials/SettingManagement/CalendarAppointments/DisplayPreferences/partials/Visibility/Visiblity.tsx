
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';

export const Visiblity = () => {
  const theme = useTheme();

  return (
    <Grid
      item
      p={2}
      mb={10}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Visibility of Canceled Appointments
        </Body2>
        <EditButton onClick={() => console.log()} />
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Usually when appointments are canceled, they are no longer visible on
          the calendar. Select the types of cancellations you would still like to see
          as "Canceled" on the calendar.
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Visible on calendar
        </Body2>
        <Body2 mt={1} fontSize={15} fontWeight={500}>
          Late Cancellation, No Show
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Visible on calendar
        </Body2>
        <Body2 mt={1} fontSize={15} fontWeight={500}>
          Normal Cancellation
        </Body2>
      </Grid>
    </Grid>
  )
} 