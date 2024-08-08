import { Body2, Box, Button } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { useState } from 'react';
import { addItem } from 'reducers/index';

export const FormAppointmentDetails = (props) => {
  const [email, setEmail] = useState('');
  const [emailAdd, setEmailAdd] = useState('');
  const theme = useTheme();


  return (
    <>
      <Grid container direction=' column' lg={10}>
        <Grid
          container
          p={3}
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
          mb={20}
        >
          <Grid item my={2}>
            <Body2 fontSize={16} fontWeight={600}>
              Appointment Details
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2 sx={{ color: "#808080" }} fontWeight={500} fontSize={14}>
              Displays the selected services and service providers, as well as the date and time of the appointment.
            </Body2>
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => { props.onChange() }}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => { { dispatch(addItem('appointment')); props.onChange('Appointment Details') } }}
              >
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
