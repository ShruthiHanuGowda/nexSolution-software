import { useState } from 'react';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { useParams } from 'react-router-dom';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Box } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { useNavigate } from 'react-router-dom';

export const ServiceEditOnlineBooking = () => {
  const theme = useTheme();
  let { name } = useParams();
  const navigate = useNavigate();

  const [availableInOnlineBooking, setAvailableInOnlineBooking] =
    useState<boolean>(false);
  const [requireHome, setRequireHome] = useState<boolean>(false);

  const [requireCredit, setRequireCredit] = useState<boolean>(false);

  const [requirePayment, setRequirePayment] = useState<boolean>(false);

  function handleAvailableOnlineBooking() {
    setAvailableInOnlineBooking(!availableInOnlineBooking);
  }

  function handleRequireHome() {
    setRequireHome(!requireHome);
  }

  function handleRequireCredit() {
    setRequireCredit(!requireCredit);
  }

  function handleRequirePayment() {
    setRequirePayment(!requirePayment);
  }

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2>Online Booking</Body2>
      </Grid>
      <Grid item mt={2.5}>
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 600,
            },
          }}
          control={
            <Switch
              checked={availableInOnlineBooking}
              onChange={handleAvailableOnlineBooking}
              name='Available in online booking'
            />
          }
          label={'Available in online booking'}
        />
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[600],
          }}
          fontSize={16}
          mb={0.5}
        >
          Description
        </Body1>
        <InputText
          aria-label='description input'
          multiline
          placeholder='Enter service description that will be visible in online booking.'
        />
      </Grid>
      <Grid item mt={3}>
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 600,
            },
          }}
          control={
            <Switch
              checked={requireHome}
              onChange={handleRequireHome}
              name='Require home address '
            />
          }
          label={'Require home address '}
        />
      </Grid>
      <Grid item mt={3}>
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 600,
            },
          }}
          control={
            <Switch
              checked={requireCredit}
              onChange={handleRequireCredit}
              name='Require a credit card'
            />
          }
          label={'Require a credit card'}
        />
      </Grid>
      <Grid item mt={3}>
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 600,
            },
          }}
          control={
            <Switch
              checked={requirePayment}
              onChange={handleRequirePayment}
              name='Require payment at the time of booking'
            />
          }
          label={'Require payment at the time of booking'}
        />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button
          variant='outlined'
          onClick={() => navigate(-1)}
        >
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
        >
          Create
        </Button>
      </Box>
    </Grid>
  );
};
