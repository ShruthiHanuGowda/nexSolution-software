import { useState, useEffect } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { addItem } from 'reducers/index';
import { useDispatch } from 'react-redux';

export const FormAppointmentDetails = (props) => {
  const [email, setEmail] = useState('');
  const [emailAdd, setEmailAdd] = useState('');
  const theme = useTheme();
  const dispatch = useDispatch();

  return (
    <>
      <Grid container direction=' column' lg={10}>
        <Grid item>
          <Body2 fontSize={16} fontWeight={600}>
            Form Fields
          </Body2>
        </Grid>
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
          mt={2}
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
                onClick={() => { { dispatch(addItem('appointment')); props.onChange() } }}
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
