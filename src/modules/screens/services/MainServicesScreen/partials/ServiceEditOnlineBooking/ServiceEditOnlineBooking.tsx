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
import { MuiTextField } from '@flyksoft/design/theme/partials/components/inputs/MuiTextField/MuiTextField';

export const ServiceEditOnlineBooking = () => {
  const theme = useTheme();
  let { name } = useParams();
  const [availableInOnlineBooking, setAvailableInOnlineBooking] =
    useState<boolean>(false);
  function handleAvailableOnlineBooking() {
    setAvailableInOnlineBooking(!availableInOnlineBooking);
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
        <MuiTextField />
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[600],
          }}
          fontSize={16}
          mb={0.5}
        >
          Category Name
        </Body1>
        <Body2 fontSize={15} fontWeight={500}>
          Skin Care
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[600],
          }}
          fontSize={16}
          mb={0.5}
        >
          Duration
        </Body1>
        <Body2 fontSize={15} fontWeight={500}>
          30 min
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[600],
          }}
          fontSize={16}
          mb={0.5}
        >
          Price
        </Body1>
        <Body2 fontSize={15} fontWeight={500}>
          AED 35.00
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[600],
          }}
          fontSize={16}
          mb={0.5}
        >
          Vat
        </Body1>
        <Body2 fontSize={15} fontWeight={500}>
          5%
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[600],
          }}
          fontSize={16}
          mb={0.5}
        >
          Points Need
        </Body1>
        <Body2 fontSize={15} fontWeight={500}>
          15
        </Body2>
      </Grid>
    </Grid>
  );
};
